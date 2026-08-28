terraform {
  required_version = ">= 1.5.0"
  required_providers {
    azurerm = {
      source  = "hashicorp/azurerm"
      version = "~> 3.100"
    }
    random = {
      source  = "hashicorp/random"
      version = "~> 3.6"
    }
  }
}

provider "azurerm" {
  features {}
}

# Suffix para garantir unicidade global do ACR
resource "random_string" "suffix" {
  length  = 6
  special = false
  upper   = false
}

# 1. Grupo de Recursos
resource "azurerm_resource_group" "rg" {
  name     = var.resource_group_name
  location = var.location

  tags = {
    Environment = var.environment
    Project     = "LisosByJu"
    ManagedBy   = "Terraform"
  }
}

# 2. Log Analytics Workspace (Primeiros 5 GB/mês são gratuitos no Azure Monitor)
resource "azurerm_log_analytics_workspace" "logs" {
  name                = "log-${var.app_name}-${random_string.suffix.result}"
  location            = azurerm_resource_group.rg.location
  resource_group_name = azurerm_resource_group.rg.name
  sku                 = "PerGB2018"
  retention_in_days   = 30

  tags = {
    Environment = var.environment
    Project     = "LisosByJu"
  }
}

# 3. Ambiente para Container Apps (Plano de Consumo Serverless / Tier Free)
resource "azurerm_container_app_environment" "env" {
  name                       = "env-${var.app_name}"
  location                   = azurerm_resource_group.rg.location
  resource_group_name        = azurerm_resource_group.rg.name
  log_analytics_workspace_id = azurerm_log_analytics_workspace.logs.id

  tags = {
    Environment = var.environment
    Project     = "LisosByJu"
  }
}

# 4. Azure Container App (Consumo Serverless: 180k vCPU-s e 360k GiB-s GRÁTIS/mês)
resource "azurerm_container_app" "app" {
  name                         = var.app_name
  container_app_environment_id = azurerm_container_app_environment.env.id
  resource_group_name          = azurerm_resource_group.rg.name
  revision_mode                = "Single"

  dynamic "secret" {
    for_each = var.gemini_api_key != "" ? [1] : []
    content {
      name  = "gemini-api-key"
      value = var.gemini_api_key
    }
  }

  template {
    # min_replicas = 0 garante escala para zero quando inativo (ZERO consumo de CPU fora de uso)
    min_replicas = 0
    max_replicas = 2

    container {
      name   = "lisosbyju-web"
      image  = var.use_quickstart_image ? "mcr.microsoft.com/azuredocs/aci-helloworld:latest" : "${var.image_name}:${var.image_tag}"
      cpu    = 0.25
      memory = "0.5Gi"

      env {
        name  = "NODE_ENV"
        value = "production"
      }

      env {
        name  = "PORT"
        value = "8080"
      }

      dynamic "env" {
        for_each = var.gemini_api_key != "" ? [1] : []
        content {
          name        = "GEMINI_API_KEY"
          secret_name = "gemini-api-key"
        }
      }
    }
  }

  ingress {
    external_enabled = true
    target_port      = 8080
    transport        = "auto"

    traffic_weight {
      percentage      = 100
      latest_revision = true
    }
  }

  tags = {
    Environment = var.environment
    Project     = "LisosByJu"
  }

  depends_on = [
    azurerm_container_app_environment.env
  ]
}
