import { MessageSquare, Users, Bell, MoreHorizontal, Search } from 'lucide-react'

export default function BottomNavbar({
  activeTab,
  onTabChange,
  onOpenSearch,
  onOpenNotifs,
  onOpenMore,
  unreadNotifs
}) {
  const tabs = [
    { id: 'chats', icon: <MessageSquare size={22} />, label: 'Chats' },
    { id: 'groups', icon: <Users size={22} />, label: 'Groups' },
    { id: 'search', icon: <Search size={22} />, label: 'Search', action: onOpenSearch },
    {
      id: 'notifs', icon: <Bell size={22} />, label: 'Alerts',
      badge: unreadNotifs > 0 ? unreadNotifs : null,
      action: onOpenNotifs
    },
    { id: 'more', icon: <MoreHorizontal size={22} />, label: 'More', action: onOpenMore },
  ]

  return (
    <nav style={{
      position: 'fixed',
      bottom: 0,
      left: 0,
      right: 0,
      height: 'calc(60px + env(safe-area-inset-bottom))',
      paddingBottom: 'env(safe-area-inset-bottom)',
      background: 'var(--glass-bg)',
      backdropFilter: 'var(--glass-blur)',
      WebkitBackdropFilter: 'var(--glass-blur)',
      borderTop: '1px solid var(--border-default)',
      display: 'flex',
      alignItems: 'center',
      zIndex: 100,
      boxShadow: '0 -4px 20px rgba(0,0,0,0.3)'
    }}>
      {tabs.map(tab => {
        const isActive = activeTab === tab.id && !tab.action
        return (
          <button
            key={tab.id}
            onClick={tab.action || (() => onTabChange(tab.id))}
            style={{
              flex: 1,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 3,
              padding: '6px 4px',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              color: isActive ? 'var(--accent)' : 'var(--text-muted)',
              position: 'relative',
              transition: 'color 0.15s ease',
            }}
          >
            {/* Active indicator */}
            {isActive && (
              <div style={{
                position: 'absolute',
                top: 0,
                left: '50%',
                transform: 'translateX(-50%)',
                width: 28,
                height: 3,
                background: 'var(--accent)',
                borderRadius: '0 0 4px 4px',
              }} />
            )}

            <div style={{ position: 'relative' }}>
              {tab.icon}
              {tab.badge && (
                <span style={{
                  position: 'absolute',
                  top: -5,
                  right: -7,
                  background: '#ef4444',
                  color: '#fff',
                  fontSize: 9,
                  fontWeight: 700,
                  borderRadius: 999,
                  padding: '1px 4px',
                  minWidth: 16,
                  textAlign: 'center',
                  border: '1.5px solid var(--bg-deep)'
                }}>
                  {tab.badge > 99 ? '99+' : tab.badge}
                </span>
              )}
            </div>
            <span style={{ fontSize: 10, fontWeight: isActive ? 700 : 500, fontFamily: 'var(--font-body)' }}>
              {tab.label}
            </span>
          </button>
        )
      })}
    </nav>
  )
}
