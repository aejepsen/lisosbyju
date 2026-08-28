output "app_url" {
  description = "URL pública HTTPS da aplicação Lisos by Jú"
  value       = "https://${azurerm_container_app.app.ingress[0].fqdn}"
}

output "app_fqdn" {
  description = "FQDN do Container App"
  value       = azurerm_container_app.app.ingress[0].fqdn
}



output "resource_group_name" {
  description = "Nome do Grupo de Recursos criado"
  value       = azurerm_resource_group.rg.name
}

output "container_app_name" {
  description = "Nome do Azure Container App"
  value       = azurerm_container_app.app.name
}
