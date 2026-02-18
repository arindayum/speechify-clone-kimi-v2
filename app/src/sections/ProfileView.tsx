import { 
  User, 
  Settings, 
  Moon, 
  Globe, 
  HelpCircle, 
  Star,
  ChevronRight,
  Headphones,
  Clock,
  BookOpen,
  Award
} from 'lucide-react';

interface StatItem {
  icon: React.ReactNode;
  label: string;
  value: string;
  color: string;
}

const stats: StatItem[] = [
  {
    icon: <Clock className="w-5 h-5" />,
    label: 'Listening Time',
    value: '47h 32m',
    color: 'text-blue-400',
  },
  {
    icon: <BookOpen className="w-5 h-5" />,
    label: 'Books Finished',
    value: '12',
    color: 'text-green-400',
  },
  {
    icon: <Headphones className="w-5 h-5" />,
    label: 'Current Streak',
    value: '15 days',
    color: 'text-purple-400',
  },
  {
    icon: <Award className="w-5 h-5" />,
    label: 'Achievements',
    value: '8',
    color: 'text-yellow-400',
  },
];

const menuItems = [
  { icon: <Settings className="w-5 h-5" />, label: 'Settings', hasArrow: true },
  { icon: <Moon className="w-5 h-5" />, label: 'Dark Mode', hasArrow: false, toggle: true },
  { icon: <Globe className="w-5 h-5" />, label: 'Language', hasArrow: true, value: 'English' },
  { icon: <Star className="w-5 h-5" />, label: 'Rate App', hasArrow: true },
  { icon: <HelpCircle className="w-5 h-5" />, label: 'Help & Support', hasArrow: true },
];

export function ProfileView() {
  return (
    <div className="flex flex-col h-full bg-black pb-24">
      {/* Header */}
      <div className="px-4 py-6 border-b border-zinc-800">
        <div className="flex items-center gap-4">
          {/* Avatar */}
          <div className="w-20 h-20 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
            <User className="w-10 h-10 text-white" />
          </div>
          
          {/* Info */}
          <div className="flex-1">
            <h1 className="text-xl font-bold text-white mb-1">Guest User</h1>
            <p className="text-sm text-zinc-500 mb-2">Free Plan</p>
            <button className="px-4 py-1.5 bg-indigo-600 text-white text-xs font-medium rounded-full hover:bg-indigo-500 transition-colors">
              Upgrade to Pro
            </button>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="px-4 py-4">
        <div className="grid grid-cols-2 gap-3">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="p-4 bg-zinc-900 rounded-xl"
            >
              <div className={`${stat.color} mb-2`}>
                {stat.icon}
              </div>
              <p className="text-2xl font-bold text-white mb-1">{stat.value}</p>
              <p className="text-xs text-zinc-500">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Menu */}
      <div className="px-4 py-4">
        <h2 className="text-sm font-semibold text-zinc-500 uppercase tracking-wider mb-3">
          Preferences
        </h2>
        <div className="space-y-1">
          {menuItems.map((item, index) => (
            <button
              key={index}
              className="w-full flex items-center gap-4 p-4 bg-zinc-900 rounded-xl hover:bg-zinc-800 transition-colors"
            >
              <div className="text-zinc-400">
                {item.icon}
              </div>
              <span className="flex-1 text-left text-white font-medium">
                {item.label}
              </span>
              {item.value && (
                <span className="text-sm text-zinc-500">{item.value}</span>
              )}
              {item.toggle ? (
                <div className="w-12 h-6 bg-indigo-600 rounded-full relative">
                  <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full" />
                </div>
              ) : item.hasArrow ? (
                <ChevronRight className="w-5 h-5 text-zinc-500" />
              ) : null}
            </button>
          ))}
        </div>
      </div>

      {/* Version */}
      <div className="px-4 py-4 text-center">
        <p className="text-xs text-zinc-600">Speechify TTS v1.0.0</p>
      </div>
    </div>
  );
}
