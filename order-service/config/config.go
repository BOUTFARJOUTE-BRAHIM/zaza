package config

import (
	"log"
	"os"

	"github.com/joho/godotenv"
)

type Config struct {
	Port           string
	DbHost         string
	DbPort         string
	DbName         string
	DbUser         string
	DbPassword     string
	AuthServiceUrl string
}

func LoadConfig() *Config {
	err := godotenv.Load()
	if err != nil {
		log.Println("No .env file found, using environment variables")
	}

	return &Config{
		Port:           getEnv("PORT", "3003"),
		DbHost:         getEnv("DB_HOST", "localhost"),
		DbPort:         getEnv("DB_PORT", "5432"),
		DbName:         getEnv("DB_NAME", "order_db"),
		DbUser:         getEnv("DB_USER", "postgres"),
		DbPassword:     getEnv("DB_PASSWORD", "postgres"),
		AuthServiceUrl: getEnv("AUTH_SERVICE_URL", "http://localhost:3001"),
	}
}

func getEnv(key, defaultValue string) string {
	value := os.Getenv(key)
	if value == "" {
		return defaultValue
	}
	return value
}
