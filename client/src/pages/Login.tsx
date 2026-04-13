// src/pages/Login.tsx
import { useState } from 'react'
import type { FormEvent } from 'react'
import { useNavigate } from 'react-router'
import { useAuth } from '../contexts/AuthContext'

export function Login() {
  const [email, setEmail]           = useState('')
  const [senha, setSenha]           = useState('')
  const [erro, setErro]             = useState<string | null>(null)
  const [carregando, setCarregando] = useState(false)

  const { login } = useAuth()
  const navigate  = useNavigate()

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    setErro(null)
    setCarregando(true)

    try {
      await login(email, senha)
      navigate('/')
    } catch (err: unknown) {
      setErro(err instanceof Error ? err.message : 'Erro ao fazer login.')
    } finally {
      setCarregando(false)
    }
  }

  return (
    <div className="bg-slate-800 min-h-screen flex items-center justify-center">
      <div className="bg-slate-200 p-10 rounded-xl shadow-lg w-full max-w-md">
        
        <h1 className="text-3xl font-bold text-center mb-6 text-black">
          iRepair
        </h1>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            className="p-3 rounded-lg border-2 text-center text-lg focus:outline-none focus:border-emerald-400"
            required
          />

          <input
            type="password"
            placeholder="Senha"
            value={senha}
            onChange={e => setSenha(e.target.value)}
            className="p-3 rounded-lg border-2 text-center text-lg focus:outline-none focus:border-emerald-400"
            required
          />

          {erro && (
            <p className="text-red-500 text-center text-sm">
              {erro}
            </p>
          )}

          <button
            type="submit"
            disabled={carregando}
            className="bg-white text-gray-600 py-2 rounded-md hover:bg-emerald-400 transition font-semibold"
          >
            {carregando ? 'Entrando...' : 'Entrar'}
          </button>
        </form>
      </div>
    </div>
  )
}