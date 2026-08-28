# ☁️ Lisos by Jú - Infraestrutura como Código (Terraform na Azure)

Este diretório contém a infraestrutura em **Terraform** para provisionar e hospedar a aplicação **Lisos by Jú** na **Microsoft Azure** utilizando containers no plano **Serverless / Free Tier**.

---

## 🏗️ Recursos Provisionados

| Recurso Azure | Descrição | Tier / Custo |
| :--- | :--- | :--- |
| **Resource Group** (`rg-lisosbyju-prod`) | Agrupamento dos serviços | Gratuito |
| **Azure Container Apps** | Hospedagem do container Docker da aplicação | **Tier Free / Consumo** (180.000 vCPU-s + 360.000 GiB-s + 2M requisições/mês grátis). Escala para `0` réplicas quando ocioso. |
| **Azure Log Analytics** | Monitoramento e logs da aplicação | **5 GB/mês grátis** no Azure Monitor |
| **Azure Container Registry (ACR)** | Armazenamento seguro da imagem Docker | Tier Básico (`Basic`) |

---

## ⚡ Como Fazer o Deploy (1 Comando)

Você pode executar o script automatizado que cria a infraestrutura, compila a imagem Docker, faz o upload e disponibiliza a URL pública:

```bash
./terraform/deploy.sh
```

---

## 🛠️ Deploy Manual Passo a Passo

Se preferir executar comando por comando:

1. **Acesse a pasta do Terraform:**
   ```bash
   cd terraform
   terraform init
   ```

2. **Crie o Resource Group e o Registro de Containers:**
   ```bash
   terraform apply -target=azurerm_container_registry.acr -auto-approve
   ```

3. **Faça o build e envio da imagem Docker:**
   ```bash
   ACR_SERVER=$(terraform output -raw acr_login_server)
   az acr login --name $ACR_SERVER
   cd ..
   docker build -t $ACR_SERVER/lisosbyju:latest .
   docker push $ACR_SERVER/lisosbyju:latest
   cd terraform
   ```

4. **Aplique o Container App:**
   ```bash
   terraform apply -auto-approve
   ```

5. **Obtenha a URL da aplicação:**
   ```bash
   terraform output app_url
   ```

---

## 🧹 Como Destruir os Recursos

Para remover todos os recursos criados e evitar custos:

```bash
./terraform/destroy.sh
```
ou
```bash
cd terraform && terraform destroy
```
