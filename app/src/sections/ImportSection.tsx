import { 
  FolderOpen, 
  BookOpen, 
  Cloud,
  Camera,
  Type,
  Link2,
  Plus,
  HardDrive
} from 'lucide-react';

interface ImportOption {
  id: string;
  name: string;
  icon: React.ReactNode;
  color: string;
  bgColor: string;
}

const importOptions: ImportOption[] = [
  {
    id: 'files',
    name: 'Files',
    icon: <FolderOpen className="w-6 h-6" />,
    color: 'text-blue-400',
    bgColor: 'bg-blue-400/10',
  },
  {
    id: 'gdrive',
    name: 'GDrive',
    icon: <HardDrive className="w-6 h-6" />,
    color: 'text-green-400',
    bgColor: 'bg-green-400/10',
  },
  {
    id: 'kindle',
    name: 'Kindle',
    icon: <BookOpen className="w-6 h-6" />,
    color: 'text-orange-400',
    bgColor: 'bg-orange-400/10',
  },
  {
    id: 'onedrive',
    name: 'OneDrive',
    icon: <Cloud className="w-6 h-6" />,
    color: 'text-sky-400',
    bgColor: 'bg-sky-400/10',
  },
  {
    id: 'scan',
    name: 'Scan',
    icon: <Camera className="w-6 h-6" />,
    color: 'text-purple-400',
    bgColor: 'bg-purple-400/10',
  },
  {
    id: 'text',
    name: 'Text',
    icon: <Type className="w-6 h-6" />,
    color: 'text-pink-400',
    bgColor: 'bg-pink-400/10',
  },
  {
    id: 'link',
    name: 'Link',
    icon: <Link2 className="w-6 h-6" />,
    color: 'text-cyan-400',
    bgColor: 'bg-cyan-400/10',
  },
  {
    id: 'more',
    name: 'More',
    icon: <Plus className="w-6 h-6" />,
    color: 'text-zinc-400',
    bgColor: 'bg-zinc-400/10',
  },
];

interface ImportSectionProps {
  onImportText: () => void;
}

export function ImportSection({ onImportText }: ImportSectionProps) {
  const handleOptionClick = (optionId: string) => {
    if (optionId === 'text') {
      onImportText();
    }
  };

  return (
    <div className="px-4 py-6">
      <h3 className="text-lg font-semibold text-white mb-4">Import & Listen</h3>
      
      <div className="grid grid-cols-4 gap-3">
        {importOptions.map((option) => (
          <button
            key={option.id}
            onClick={() => handleOptionClick(option.id)}
            className="flex flex-col items-center gap-2 p-3 rounded-xl bg-zinc-900 hover:bg-zinc-800 transition-colors group"
          >
            <div className={`w-12 h-12 rounded-xl ${option.bgColor} flex items-center justify-center ${option.color} group-hover:scale-110 transition-transform`}>
              {option.icon}
            </div>
            <span className="text-xs text-zinc-400 group-hover:text-white transition-colors">
              {option.name}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
