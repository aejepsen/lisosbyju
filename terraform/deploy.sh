#!/usr/bin/env bash
set -e

echo "=================================================="
echo "🚀 Lisos by Jú - Deploy Azure Container Apps"
echo "=================================================="

# Diretório base
ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
TF_DIR="$ROOT_DIR/terraform"

cd "$TF_DIR"

# 1. Verificar autenticação na Azure CLI
echo "🔍 Verificando autenticação na Azure..."
ACCOUNT=$(az account show --query "user.name" -o tsv 2>/dev/null || true)
if [ -z "$ACCOUNT" ]; then
  echo "⚠️ Você não está autenticado no Azure CLI. Executando 'az login'..."
  az login
else
  echo "✅ Conectado na Azure como: $ACCOUNT"
fi

# 2. Inicializar Terraform
echo "📦 Inicializando Terraform..."
terraform init

# 3. Construir e enviar imagem Docker para o Docker Hub
echo "🐳 Construindo imagem Docker de produção..."
cd "$ROOT_DIR"
docker build -t "aejepsen/lisosbyju:latest" .

echo "⬆️ Enviando imagem para o Docker Hub (100% gratuito)..."
docker push "aejepsen/lisosbyju:latest"

# 4. Aplicar infraestrutura na Azure (Container App Serverless)
echo "🌐 Atualizando Azure Container App (Consumo Serverless / Tier Free)..."
cd "$TF_DIR"
terraform apply -auto-approve

echo ""
echo "=================================================="
echo "🎉 DEPLOY CONCLUÍDO COM SUCESSO!"
echo "=================================================="
APP_URL=$(terraform output -raw app_url)
echo "🔗 Acesse sua aplicação em: $APP_URL"
echo "=================================================="
