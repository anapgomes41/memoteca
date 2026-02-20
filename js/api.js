const urlBase = 'http://localhost:3000'

const api = {
  async buscarPensamentos() {
    try {
      const response = await fetch(`${urlBase}/pensamentos`)
      return await response.json()
    }
    catch (error) {
      alert('Erro ao buscar pensamentos')
      throw error
    }
  },

  async salvarPensamento(pensamento) {
    try {
      const response = await fetch(`${urlBase}/pensamentos`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(pensamento)
      })
      return await response.json()
    }
    catch (error) {
      alert('Erro ao salvar pensamento')
      throw error
    }
  },

  async buscarPensamentoPorId(id) {
    try {
      const response = await fetch(`${urlBase}/pensamentos/${id}`)
      return await response.json()
    }
    catch (error) {
      alert('Erro ao buscar pensamento')
      throw error
    }
  },

  async editarPensamento(pensamento) {
    try {
      const response = await fetch(`${urlBase}/pensamentos/${pensamento.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(pensamento)
      })
      return await response.json()
    }
    catch (error) {
      alert('Erro ao editar pensamento')
      throw error
    }
  },

  async excluirPensamento(id) {
    try {
      const response = await fetch(`${urlBase}/pensamentos/${id}`, {
        method: "DELETE",
    })
      return await response.json()
    }
    catch (error) {
      alert('Erro ao excluir pensamento')
      throw error
    }
  }
}

export default api
