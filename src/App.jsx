import { useState } from 'react'
import axios from 'axios'

const API = 'http://localhost:3001'

function App() {
  const [email, setEmail] = useState('')
  const [motDePasse, setMotDePasse] = useState('')
  const [token, setToken] = useState(null)
  const [nom, setNom] = useState('')
  const [erreur, setErreur] = useState('')
  const [chargement, setChargement] = useState(false)

  const seConnecter = async () => {
    setErreur('')
    setChargement(true)
    try {
      const res = await axios.post(`${API}/auth/login`, { email, motDePasse })
      setToken(res.data.token)
      setNom(res.data.nom)
    } catch (err) {
      setErreur(err.response?.data?.erreur || 'Erreur de connexion')
    }
    setChargement(false)
  }

  const seDeconnecter = () => {
    setToken(null)
    setNom('')
    setEmail('')
    setMotDePasse('')
  }

  return (
    <div style={{
      minHeight: '100vh',
      background: '#0f172a',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      fontFamily: 'Arial, sans-serif',
      padding: '20px'
    }}>
      <div style={{
        background: '#1e293b',
        borderRadius: '16px',
        padding: '40px',
        width: '100%',
        maxWidth: '420px',
        border: '1px solid #334155'
      }}>

        {!token ? (
          /* FORMULAIRE DE CONNEXION */
          <div>
            <div style={{ textAlign: 'center', marginBottom: '32px' }}>
              <div style={{ fontSize: '48px', marginBottom: '12px' }}>🔐</div>
              <h1 style={{ color: 'white', fontSize: '24px', marginBottom: '8px' }}>
                Connexion
              </h1>
              <p style={{ color: '#64748b', fontSize: '14px' }}>
                Entrez vos identifiants pour accéder
              </p>
            </div>

            <div style={{ marginBottom: '16px' }}>
              <label style={{ color: '#94a3b8', fontSize: '13px', display: 'block', marginBottom: '6px' }}>
                Email
              </label>
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="votre@email.com"
                style={{
                  width: '100%',
                  padding: '12px 16px',
                  borderRadius: '8px',
                  border: '1px solid #334155',
                  background: '#0f172a',
                  color: 'white',
                  fontSize: '15px',
                  outline: 'none',
                  boxSizing: 'border-box'
                }}
              />
            </div>

            <div style={{ marginBottom: '24px' }}>
              <label style={{ color: '#94a3b8', fontSize: '13px', display: 'block', marginBottom: '6px' }}>
                Mot de passe
              </label>
              <input
                type="password"
                value={motDePasse}
                onChange={e => setMotDePasse(e.target.value)}
                onKeyPress={e => e.key === 'Enter' && seConnecter()}
                placeholder="••••••••"
                style={{
                  width: '100%',
                  padding: '12px 16px',
                  borderRadius: '8px',
                  border: '1px solid #334155',
                  background: '#0f172a',
                  color: 'white',
                  fontSize: '15px',
                  outline: 'none',
                  boxSizing: 'border-box'
                }}
              />
            </div>

            {erreur && (
              <div style={{
                background: '#fee2e2',
                color: '#dc2626',
                padding: '12px 16px',
                borderRadius: '8px',
                marginBottom: '16px',
                fontSize: '14px'
              }}>
                ❌ {erreur}
              </div>
            )}

            <button
              onClick={seConnecter}
              disabled={chargement}
              style={{
                width: '100%',
                padding: '14px',
                background: chargement ? '#475569' : '#2563eb',
                color: 'white',
                border: 'none',
                borderRadius: '8px',
                fontSize: '16px',
                fontWeight: 'bold',
                cursor: chargement ? 'not-allowed' : 'pointer'
              }}
            >
              {chargement ? 'Connexion...' : 'Se connecter 🔐'}
            </button>
          </div>
        ) : (
          /* PAGE APRÈS CONNEXION */
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '64px', marginBottom: '16px' }}>🎉</div>
            <h1 style={{ color: '#16a34a', fontSize: '24px', marginBottom: '8px' }}>
              Connecté !
            </h1>
            <p style={{ color: '#e2e8f0', fontSize: '18px', marginBottom: '8px' }}>
              Bienvenue <strong>{nom}</strong> !
            </p>
            <div style={{
              background: '#0f172a',
              borderRadius: '8px',
              padding: '16px',
              marginBottom: '24px',
              marginTop: '16px'
            }}>
              <p style={{ color: '#64748b', fontSize: '12px', marginBottom: '8px' }}>
                🔑 Token JWT
              </p>
              <p style={{
                color: '#60a5fa',
                fontSize: '10px',
                wordBreak: 'break-all',
                fontFamily: 'monospace'
              }}>
                {token.substring(0, 50)}...
              </p>
            </div>
            <button
              onClick={seDeconnecter}
              style={{
                width: '100%',
                padding: '14px',
                background: '#dc2626',
                color: 'white',
                border: 'none',
                borderRadius: '8px',
                fontSize: '16px',
                fontWeight: 'bold',
                cursor: 'pointer'
              }}
            >
              Se déconnecter 🚪
            </button>
          </div>
        )}

      </div>
    </div>
  )
}

export default App