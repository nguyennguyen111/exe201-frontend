import { NavLink, Link } from 'react-router-dom'
import {
  FaTachometerAlt,
  FaUsers,
  FaDog,
  FaConciergeBell,
  FaBoxOpen,
  FaClipboardList,
  FaCalendarAlt,
  FaSignOutAlt,
  FaMoneyCheckAlt,
  FaReceipt
} from 'react-icons/fa'
import { useState } from 'react'

const menuItems = [
  { label: 'Tổng quan hệ thống', icon: <FaTachometerAlt />, to: '/admin' },
  {
    label: 'Quản lý người dùng',
    icon: <FaUsers />,
    to: '/admin/users',
    subMenu: [
      { label: 'Danh sách PT', to: '/admin/users/pts' },
      { label: 'Danh sách Học viên', to: '/admin/users/students' }
    ]
  },
  {
    label: 'Thống kê giao dịch',
    icon: <FaReceipt />,
    to: '/admin-transactions'
  },
  { label: 'Xác minh PT', icon: <FaTachometerAlt />, to: '/admin/pt-requests' },

  {
    label: 'Yêu cầu Rút Tiền',
    icon: <FaMoneyCheckAlt />,
    subMenu: [
      { label: 'Tất cả', to: '/admin/payouts' },
      { label: 'Đang chờ', to: '/admin/payouts?status=pending' },
      { label: 'Hoàn thành', to: '/admin/payouts?status=completed' },
      { label: 'Từ chối', to: '/admin/payouts?status=rejected' }
    ]
  },
  { label: 'Đăng xuất', icon: <FaSignOutAlt />, to: '/logout' }
]

export default function SidebarAdmin() {
  const [openMenu, setOpenMenu] = useState(null)

  return (
    <aside className="h-screen w-64 bg-[#0f172a] border-r border-slate-800 shadow-lg flex flex-col py-8 px-4 text-gray-200">
      {/* Logo */}
      <div className="mb-8 text-2xl font-bold text-orange-500 text-center">
        F Admin
      </div>

      {/* Menu Navigation */}
      <nav className="flex flex-col gap-2">
        {menuItems.map((item) =>
          item.subMenu ? (
            <div key={item.label}>
              {/* Main Menu Item */}
              <div
                className="flex items-center gap-3 px-4 py-2 font-medium text-gray-300 cursor-pointer select-none hover:bg-slate-800 rounded-lg transition-colors duration-200"
                onClick={() =>
                  setOpenMenu(openMenu === item.label ? null : item.label)
                }
              >
                <span className="text-lg text-orange-400">{item.icon}</span>
                <span>{item.label}</span>
                <span className="ml-auto text-xs text-gray-400">
                  {openMenu === item.label ? '▲' : '▼'}
                </span>
              </div>

              {/* Submenu */}
              {openMenu === item.label && (
                <div className="ml-8 mt-1 flex flex-col gap-1 animate-fade-in">
                  {item.subMenu.map((sub) => (
                    <NavLink
                      key={sub.to}
                      to={sub.to}
                      className={({ isActive }) =>
                        `block px-4 py-1 rounded transition-all duration-200 text-sm ${
                          isActive
                            ? 'bg-orange-500 text-white font-semibold'
                            : 'text-gray-400 hover:text-white hover:bg-slate-800'
                        }`
                      }
                    >
                      {sub.label}
                    </NavLink>
                  ))}
                </div>
              )}
            </div>
          ) : (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/admin'}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                  isActive
                    ? 'bg-orange-500 text-white'
                    : 'text-gray-300 hover:text-white hover:bg-slate-800'
                }`
              }
            >
              <span className="text-lg text-orange-400">{item.icon}</span>
              <span>{item.label}</span>
            </NavLink>
          )
        )}
      </nav>
    </aside>
  )
}
