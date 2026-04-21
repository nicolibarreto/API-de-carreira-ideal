def descrever_ferramenta(nome_ferramenta):
    descricoes = {
        "Copilot Chat": "Assistente de chat para programadores integrado ao editor",
        "Copilot CLI": "Ferramenta para gerar comandos de terminal a partir de descricoes",
        "Copilot Labs": "Conjunto experimental de funcionalidades adicionais do Copilot",
    }
    return descricoes.get(nome_ferramenta, "ferramenta nao encontrada")


entrada = input().strip()
print(descrever_ferramenta(entrada))
