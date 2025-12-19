package main

import (
	"context"
	"fmt"
	"net/http"

	"github.com/danielwidhiarto/njotify/data/controller"
	"github.com/danielwidhiarto/njotify/database"
	"github.com/danielwidhiarto/njotify/helper"
	"github.com/danielwidhiarto/njotify/model"
	"github.com/danielwidhiarto/njotify/repository"
	"github.com/danielwidhiarto/njotify/router"
	"github.com/danielwidhiarto/njotify/service"
	"github.com/go-playground/validator/v10"
	"github.com/go-redis/redis"
)

func NewRedisClient() *redis.Client {
	client := redis.NewClient(&redis.Options{
		Addr:     "localhost:6379",
		Password: "",
		DB:       0,
	})

	return client
}

func main() {
	rdb := NewRedisClient()
	fmt.Println(rdb.Context())

	ctx := context.Background()

	err_redis := rdb.WithContext(ctx).Set("foo", "bar", 0).Err()
	if err_redis != nil {
		fmt.Println("Cannot set value")
	}

	val, err1 := rdb.WithContext(ctx).Get("foo").Result()
	if err1 != nil {
		fmt.Println("Cannot get value")
	}
	fmt.Println("foo", val)

	database.ConnectDB()
	db := database.GetDB()

	// User
	db.AutoMigrate(&model.User{})

	validate := validator.New()
	userRepository := repository.NewUserRepositoryImpl(db)
	userService := service.NewUserServiceImpl(userRepository, validate)
	userController := controller.NewUserController(userService, rdb)

	// Album
	db.AutoMigrate(&model.Album{})

	albumRepository := repository.NewAlbumRepositoryImpl(db)
	albumService := service.NewAlbumServiceImpl(albumRepository, validate)
	albumController := controller.NewAlbumController(albumService)

	routes := router.NewRouter(userController, albumController)

	server := &http.Server{
		Addr:    ":8080",
		Handler: routes,
	}

	err := server.ListenAndServe()
	helper.CheckPanic(err)
}
