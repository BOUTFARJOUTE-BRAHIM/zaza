package routes

import (
	"order-service/controllers"

	"github.com/gin-gonic/gin"
)

func SetupRoutes(router *gin.RouterGroup, controller *controllers.OrderController) {
	router.POST("/orders", controller.CreateOrder)
	router.GET("/orders/user/:userID", controller.GetUserOrders)
	router.GET("/orders/:orderID", controller.GetOrderByID)
	router.PUT("/orders/:orderID/status", controller.UpdateOrderStatus)
}
