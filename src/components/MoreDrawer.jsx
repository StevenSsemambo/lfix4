import { useEffect, useRef } from 'react'
import { X, Settings, Bell, Search, LogOut, Moon, Sun, Keyboard } from 'lucide-react'
import { useStore } from '../lib/store'
import Avatar from './Avatar'
import { signOut, setOnlineStatus } from '../lib/supabase'

const BOTTOM_NAV_H = 60 // keep in sync with BottomNavbar height

export default function MoreDrawer({
  open,
  onClose,
  onOpenSettings,
  onOpenSearch,
  onOpenNotifs,
  onOpenShortcuts,
  unreadNotifs
}) {
  const { user, profile, theme, setTheme } = useStore()
  const drawerRef = useRef(null)

  // Lock body scroll while drawer is open
  useEffect(() => {
    if (open) document.body.style.overflow = 'hidden'
    else document.body.style.overflow = ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  const handleSignOut = async () => {
    if (user) await setOnlineStatus(user.id, 'offline')
    await signOut()
    onClose()
  }

  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark'
    setTheme(next)
    document.documentElement.setAttribute('data-theme', next)
  }

  const menuItems = [
    {
      icon: <Search size={20} />,
      label: 'Search',
      action: () => { onOpenSearch(); onClose() }
    },
    {
      icon: <Bell size={20} />,
      label: 'Notifications',
      badge: unreadNotifs > 0 ? unreadNotifs : null,
      action: () => { onOpenNotifs(); onClose() }
    },
    {
      icon: <Settings size={20} />,
      label: 'Settings',
      action: () => { onOpenSettings(); onClose() }
    },
    {
      icon: <Keyboard size={20} />,
      label: 'Keyboard Shortcuts',
      action: () => { onOpenShortcuts(); onClose() }
    },
    {
      icon: theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />,
      label: theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode',
      action: toggleTheme
    },
  ]

  if (!open) return null

  return (
    <>
      {/* Backdrop — sits above bottom nav (z-index 300) */}
      <div
        onClick={onClose}
        style={{
          position: 'fixed',
          inset: 0,
          background: 'rgba(0,0,0,0.6)',
          backdropFilter: 'blur(4px)',
          WebkitBackdropFilter: 'blur(4px)',
          zIndex: 300,
          animation: 'fadeIn 0.15s ease',
        }}
      />

      {/* Drawer — sits above backdrop AND bottom nav */}
      <div
        ref={drawerRef}
        style={{
          position: 'fixed',
          // Sits just above the bottom navbar
          bottom: BOTTOM_NAV_H,
          left: 0,
          right: 0,
          zIndex: 301,
          background: 'var(--bg-card)',
          borderTop: '1px solid var(--border-default)',
          borderRadius: '22px 22px 0 0',
          // Max height leaving room for bottom nav + a bit of top space
          maxHeight: `calc(100dvh - ${BOTTOM_NAV_H}px - 40px)`,
          overflowY: 'auto',
          animation: 'slideUp 0.22s cubic-bezier(0.34,1.2,0.64,1)',
          boxShadow: '0 -8px 40px rgba(0,0,0,0.4)',
          // Bottom padding is just for inner breathing room — no need to account for nav
          paddingBottom: 24,
        }}
      >
        {/* Drag handle */}
        <div style={{ display: 'flex', justifyContent: 'center', paddingTop: 12, paddingBottom: 4 }}>
          <div style={{ width: 40, height: 4, borderRadius: 999, background: 'var(--border-strong)' }} />
        </div>

        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '8px 18px 14px' }}>
          <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 16, color: 'var(--text-primary)' }}>
            More
          </span>
          <button
            onClick={onClose}
            style={{
              background: 'var(--bg-hover)', border: 'none', borderRadius: '50%',
              width: 32, height: 32, display: 'flex', alignItems: 'center', justifyContent: 'center',
              cursor: 'pointer', color: 'var(--text-muted)'
            }}
          >
            <X size={16} />
          </button>
        </div>

        {/* Profile Card */}
        <div style={{
          margin: '0 14px 16px',
          background: 'var(--bg-raised)',
          border: '1px solid var(--border-default)',
          borderRadius: 'var(--radius-xl)',
          padding: '16px',
          display: 'flex',
          alignItems: 'center',
          gap: 14,
        }}>
          <div style={{ flexShrink: 0 }}>
            <Avatar profile={profile} size="lg" showStatus />
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{
              fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 16,
              color: 'var(--text-primary)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis'
            }}>
              {profile?.display_name || profile?.username || 'You'}
            </div>
            <div style={{ fontSize: 12, color: 'var(--accent)', marginTop: 1 }}>
              @{profile?.username}
            </div>
            <div style={{
              fontSize: 12, color: 'var(--text-muted)', marginTop: 3,
              whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis'
            }}>
              {profile?.status || "Hey, I'm using Leafy!"}
            </div>
          </div>
          <button
            onClick={() => { onOpenSettings(); onClose() }}
            style={{
              background: 'var(--accent-glow)',
              border: '1px solid var(--border-accent)',
              borderRadius: 'var(--radius-md)',
              padding: '6px 14px',
              color: 'var(--accent)',
              fontSize: 12, fontWeight: 600,
              cursor: 'pointer', flexShrink: 0,
              fontFamily: 'var(--font-body)'
            }}
          >
            Edit
          </button>
        </div>

        {/* Menu Items */}
        <div style={{ margin: '0 14px', background: 'var(--bg-raised)', border: '1px solid var(--border-default)', borderRadius: 'var(--radius-xl)', overflow: 'hidden' }}>
          {menuItems.map((item, i) => (
            <button
              key={i}
              onClick={item.action}
              style={{
                width: '100%',
                display: 'flex',
                alignItems: 'center',
                gap: 14,
                padding: '14px 16px',
                background: 'transparent',
                border: 'none',
                borderBottom: i < menuItems.length - 1 ? '1px solid var(--border-subtle)' : 'none',
                cursor: 'pointer',
                textAlign: 'left',
                transition: 'background var(--t)',
              }}
              onTouchStart={e => e.currentTarget.style.background = 'var(--bg-hover)'}
              onTouchEnd={e => { e.currentTarget.style.background = 'transparent' }}
              onMouseEnter={e => e.currentTarget.style.background = 'var(--bg-hover)'}
              onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
            >
              <span style={{ color: 'var(--accent)', display: 'flex', flexShrink: 0 }}>{item.icon}</span>
              <span style={{ flex: 1, fontSize: 14.5, color: 'var(--text-primary)', fontWeight: 500 }}>{item.label}</span>
              {item.badge && (
                <span style={{
                  background: '#ef4444', color: '#fff', fontSize: 11, fontWeight: 700,
                  borderRadius: 999, padding: '2px 7px', minWidth: 20, textAlign: 'center'
                }}>
                  {item.badge > 99 ? '99+' : item.badge}
                </span>
              )}
            </button>
          ))}
        </div>

        {/* Sign Out */}
        <div style={{ padding: '12px 14px 0' }}>
          <button
            onClick={handleSignOut}
            style={{
              width: '100%',
              display: 'flex',
              alignItems: 'center',
              gap: 14,
              padding: '14px 16px',
              background: 'rgba(239,68,68,0.06)',
              border: '1px solid rgba(239,68,68,0.18)',
              borderRadius: 'var(--radius-xl)',
              cursor: 'pointer',
              textAlign: 'left',
              color: '#ef4444',
              transition: 'background var(--t)',
            }}
            onTouchStart={e => e.currentTarget.style.background = 'rgba(239,68,68,0.12)'}
            onTouchEnd={e => { e.currentTarget.style.background = 'rgba(239,68,68,0.06)' }}
            onMouseEnter={e => e.currentTarget.style.background = 'rgba(239,68,68,0.12)'}
            onMouseLeave={e => e.currentTarget.style.background = 'rgba(239,68,68,0.06)'}
          >
            <LogOut size={20} />
            <span style={{ fontSize: 14.5, fontWeight: 500 }}>Sign Out</span>
          </button>
        </div>
      </div>
    </>
  )
}
