import { createContext, useContext, useState, useEffect, ReactNode } from 'react'

export type Role = 'admin' | 'gerente' | 'colaborador'

export interface User {
  id: string
  name: string
  email: string
  role: Role
  mustChangePassword?: boolean
}

interface AuthContextType {
  user: User | null
  login: (email: string, pass: string) => Promise<void>
  logout: () => void
  changePassword: (newPass: string) => Promise<void>
  isLoading: boolean
}

const mockUsers: User[] = [
  { id: '1', name: 'Ana Silva', email: 'admin@pelaspanelas.com', role: 'admin' },
  { id: '2', name: 'Carlos Oliveira', email: 'gerente@pelaspanelas.com', role: 'gerente' },
  { id: '3', name: 'Mariana Santos', email: 'colab@pelaspanelas.com', role: 'colaborador' },
]

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const stored = localStorage.getItem('@pelaspanelas:user')
    if (stored) {
      setUser(JSON.parse(stored))
    }
    setIsLoading(false)
  }, [])

  const login = async (email: string, pass: string) => {
    return new Promise<void>((resolve, reject) => {
      setTimeout(() => {
        const found = mockUsers.find((u) => u.email === email)
        if (found) {
          const isInitialPass = pass === '123456'
          const hasChangedPass = localStorage.getItem(`@pelaspanelas:pass_changed_${found.id}`)

          if (!isInitialPass && !hasChangedPass) {
            reject(new Error('Credenciais inválidas'))
            return
          }

          const authUser = { ...found, mustChangePassword: isInitialPass && !hasChangedPass }
          setUser(authUser)
          localStorage.setItem('@pelaspanelas:user', JSON.stringify(authUser))
          resolve()
        } else {
          reject(new Error('Usuário não encontrado'))
        }
      }, 500)
    })
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('@pelaspanelas:user')
  }

  const changePassword = async (newPass: string) => {
    return new Promise<void>((resolve) => {
      setTimeout(() => {
        if (user) {
          localStorage.setItem(`@pelaspanelas:pass_changed_${user.id}`, 'true')
          logout()
          resolve()
        }
      }, 500)
    })
  }

  return (
    <AuthContext.Provider value={{ user, login, logout, changePassword, isLoading }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}
