variable "resource_group_name" {
  description = "Nome do Grupo de Recursos na Azure"
  type        = string
  default     = "rg-lisosbyju"
}

variable "location" {
  description = "Região da Azure para implantação (Ex: eastus2, brazilsouth)"
  type        = string
  default     = "eastus2"
}

variable "acr_name_prefix" {
  description = "Prefixo do Azure Container Registry (somente letras minúsculas e números)"
  type        = string
  default     = "acrlisosbyju"
}

variable "app_name" {
  description = "Nome do aplicativo Azure Container App"
  type        = string
  default     = "lisosbyju-web"
}

variable "image_name" {
  description = "Nome da imagem no Docker Hub"
  type        = string
  default     = "aejepsen/lisosbyju"
}

variable "image_tag" {
  description = "Tag da imagem Docker a ser implantada"
  type        = string
  default     = "latest"
}

variable "use_quickstart_image" {
  description = "Se verdadeiro, usa imagem padrão no primeiro apply até que o build do Docker seja enviado"
  type        = bool
  default     = false
}

variable "gemini_api_key" {
  description = "Chave de API do Google Gemini (opcional)"
  type        = string
  default     = ""
  sensitive   = true
}

variable "environment" {
  description = "Ambiente de execução (development, staging, production)"
  type        = string
  default     = "production"
}
