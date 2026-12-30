from pydantic import field_validator
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8",
        case_sensitive=False,
        extra="ignore",
    )

    # Database (supports both postgresql:// and postgresql+psycopg:// URLs)
    DATABASE_URL: str = "postgresql+psycopg://vethealth:vethealth@127.0.0.1:5432/vethealth"

    # CORS - comma-separated string, parsed to list
    CORS_ORIGINS: str = (
        "http://localhost:3000,http://127.0.0.1:3000,https://vet-health-pharma-website.vercel.app"
    )

    # Environment
    ENVIRONMENT: str = "development"

    # Admin authentication
    ADMIN_USERNAME: str = "vethealth_admin"
    ADMIN_PASSWORD: str = "vethealth@123"
    AUTH_SECRET_KEY: str = "change-me-in-production-vethealth-secret-key"
    AUTH_TOKEN_TTL_SECONDS: int = 86400

    # Enquiry email notifications (temporary email; override in .env after hosting)
    ENQUIRY_NOTIFICATION_EMAIL: str = "vethealthpharma12@gmail.com"
    SMTP_HOST: str = ""
    SMTP_PORT: int = 587
    SMTP_USER: str = ""
    SMTP_PASSWORD: str = ""
    SMTP_FROM_EMAIL: str = ""
    SMTP_USE_TLS: bool = True

    @property
    def normalized_database_url(self) -> str:
        """Normalize Postgres URLs for SQLAlchemy + psycopg 3 and enable SSL for Supabase."""
        url = self.DATABASE_URL.strip()
        if url.startswith("postgres://"):
            url = "postgresql+psycopg://" + url[len("postgres://") :]
        elif url.startswith("postgresql://"):
            url = "postgresql+psycopg://" + url[len("postgresql://") :]

        is_supabase = ".supabase.co" in url or ".pooler.supabase.com" in url
        if is_supabase and "sslmode=" not in url:
            separator = "&" if "?" in url else "?"
            url = f"{url}{separator}sslmode=require"
        return url

    @property
    def cors_origins_list(self) -> list[str]:
        """Parse comma-separated CORS_ORIGINS into a list."""
        return [origin.strip() for origin in self.CORS_ORIGINS.split(",") if origin.strip()]

    @field_validator("ENVIRONMENT")
    @classmethod
    def validate_environment(cls, v: str) -> str:
        if v not in ("development", "production", "test"):
            raise ValueError("ENVIRONMENT must be 'development', 'production', or 'test'")
        return v


settings = Settings()
