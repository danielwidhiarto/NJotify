package database

import (
	"fmt"
	"log"

	"github.com/danielwidhiarto/njotify/helper"
	"gorm.io/driver/postgres"
	"gorm.io/gorm"
)

const (
	host     = "localhost"
	port     = 5432
	user     = "postgres"
	password = "postgres"
	dbname   = "njotify"
)

var DB *gorm.DB

func ConnectDB() {
	sqlInfo := fmt.Sprintf("host=%s port=%d user=%s password=%s dbname=%s",
		host,
		port,
		user,
		password,
		dbname)

	var err error
	DB, err = gorm.Open(postgres.Open(sqlInfo), &gorm.Config{})
	if err != nil {
		log.Fatal("failed to connect to database:", err)
	}

	helper.CheckPanic(err)
}

func GetDB() *gorm.DB {
	return DB
}
