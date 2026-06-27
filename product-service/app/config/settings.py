from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file=".env", env_file_encoding="utf-8")

    port: int = 3002
    db_host: str = "localhost"
    db_port: int = 5432
    db_name: str = "product_db"
    db_user: str = "postgres"
    db_password: str = "postgres"


settings = Settings()
