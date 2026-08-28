#!/usr/bin/env bash
set -e

echo "⚠️ ATENÇÃO: Esta ação irá destruir todos os recursos criados pelo Terraform na Azure."
read -p "Deseja realmente continuar? (s/N): " confirm

if [[ "$confirm" =~ ^[sS]$ ]]; then
  cd "$(dirname "${BASH_SOURCE[0]}")"
  terraform destroy -auto-approve
  echo "✅ Recursos destruídos com sucesso."
else
  echo "Operação cancelada."
fi
