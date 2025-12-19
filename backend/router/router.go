package router

import (
	"time"

	"github.com/danielwidhiarto/njotify/data/controller"
	"github.com/gin-contrib/cors"
	"github.com/gin-gonic/gin"
)

func NewRouter(userController *controller.UserController, albumController *controller.AlbumController) *gin.Engine {
	router := gin.Default()

	router.Use(func(c *gin.Context) {
		c.Writer.Header().Set("Cross-Origin-Opener-Policy", "same-origin")
		c.Writer.Header().Set("Cross-Origin-Embedder-Policy", "require-corp")
		c.Next()
	})

	router.Use(cors.New(cors.Config{
		AllowOrigins:     []string{"http://localhost:5173"},
		AllowMethods:     []string{"GET", "POST", "PUT", "DELETE", "OPTIONS"},
		AllowHeaders:     []string{"Origin", "Content-Type", "Accept"},
		AllowCredentials: true,
		MaxAge:           12 * time.Hour,
	}))

	// User
	router.GET("/find", userController.FindAll)
	router.GET("/find_user", userController.FindUser)
	router.POST("/users", userController.Create)
	router.POST("/login", userController.Login)
	router.POST("/register", userController.Register)
	router.POST("/forgot_password", userController.ForgotPassword)
	router.POST("/reset_password", userController.ResetPassword)
	router.POST("/edit_profile", userController.EditUser)
	router.POST("/edit_profile_picture", userController.EditProfilePicture)

	// Album
	router.GET("/find_album", albumController.FindAll)
	router.POST("/albums", albumController.Create)

	return router
}
