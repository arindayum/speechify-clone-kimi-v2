import { useState, useCallback } from 'react';
import type { Document } from '@/types';

const sampleDocuments: Document[] = [
  {
    id: '1',
    title: 'A Portrait of the Artist as a Young Man',
    content: `Once upon a time and a very good time it was there was a moocow coming down along the road and this moocow that was coming down along the road met a nicens little boy named baby tuckoo. His father told him that story: his father looked at him through a glass: he had a hairy face. He was baby tuckoo. The moocow came down the road where Betty Byrne lived: she sold lemon platt. O, the wild rose blossoms On the little green place. He sang that song. That was his song. O, the green wothe botheth. When you wet the bed first it is warm then it gets cold. His mother put on the oilsheet. That had the queer smell. His mother had a nicer smell than his father.`,
    coverImage: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&h=600&fit=crop',
    totalPages: 320,
    currentPage: 45,
    duration: 10620, // 2h 57m in seconds
    currentTime: 420, // 7 minutes in
    lastPlayed: new Date(Date.now() - 86400000), // Yesterday
  },
  {
    id: '2',
    title: 'Resume - Arindam Bit',
    content: `ARINDAM BIT
Pune, India
+91 7219447529 | arindam.bit@email.com

TECHNICAL SKILLS
Languages: C++, Python, JavaScript
Technologies/Frameworks: React.js, React Native, Node.js, Express.js, Socket.IO, React-Leaflet, Google Apps Script, MySQL, MongoDB, VS Code, Android Studio, JSON-RPC, ClickUp
Tools: Postman, Git, VS Code, Android Emulator (Logcat), Google Forms, Microsoft Excel
Other Skills: Full-Stack Web Development, RESTful APIs, JWT Authentication, Real-time Communication, API Testing, Automation Scripting, Content Management, Debugging, Issue Reporting

EXPERIENCE
MetaDesign Software Services Pvt. Ltd.
Technical Support (Contract) - Project: IzyPos
May 2025 - Aug 2025 | Pune, India
• Contributed to a POS platform developed in alignment with Revenu Québec's MEV-WEB requirements
• Designed a Google Forms workflow integrated with Odoo via Apps Script and JSON-RPC, allowing clients to directly submit customer data into the system
• Automated tasks using Python scripts and configured scheduled actions in Odoo
• Debugged POS issues using MongoDB logs and Android emulator with Logcat
• Created and maintained Excel sheets containing client-specific accounting data to aid financial tracking and reconciliation
• Handled merchant on-boarding and tested related tools by simulating edge cases and reporting bugs
• Verified customer authentication by sending test requests to API endpoints using Postman
• Maintained Odoo website content and configuration
• Created a client-friendly guide for navigating Odoo modules`,
    coverImage: 'https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=400&h=600&fit=crop',
    totalPages: 2,
    currentPage: 1,
    duration: 113, // 1m 53s
    currentTime: 7,
    lastPlayed: new Date(),
  },
  {
    id: '3',
    title: 'Pride and Prejudice',
    content: `It is a truth universally acknowledged, that a single man in possession of a good fortune, must be in want of a wife. However little known the feelings or views of such a man may be on his first entering a neighbourhood, this truth is so well fixed in the minds of the surrounding families, that he is considered the rightful property of some one or other of their daughters. My dear Mr. Bennet, said his lady to him one day, have you heard that Netherfield Park is let at last? Mr. Bennet replied that he had not. But it is, returned she; for Mrs. Long has just been here, and she told me all about it. Mr. Bennet made no answer. Do you not want to know who has taken it? cried his wife impatiently. You want to tell me, and I have no objection to hearing it. This was invitation enough.`,
    coverImage: 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=400&h=600&fit=crop',
    totalPages: 432,
    currentPage: 12,
    duration: 14400, // 4 hours
    currentTime: 360, // 6 minutes in
    lastPlayed: new Date(Date.now() - 172800000), // 2 days ago
  },
];

export function useDocuments() {
  const [documents, setDocuments] = useState<Document[]>(sampleDocuments);
  const [currentDocument, setCurrentDocument] = useState<Document | null>(sampleDocuments[1]);

  const addDocument = useCallback((doc: Omit<Document, 'id' | 'lastPlayed'>) => {
    const newDoc: Document = {
      ...doc,
      id: Math.random().toString(36).substr(2, 9),
      lastPlayed: new Date(),
    };
    setDocuments(prev => [newDoc, ...prev]);
    return newDoc;
  }, []);

  const updateDocument = useCallback((id: string, updates: Partial<Document>) => {
    setDocuments(prev => 
      prev.map(doc => 
        doc.id === id ? { ...doc, ...updates, lastPlayed: new Date() } : doc
      )
    );
    if (currentDocument?.id === id) {
      setCurrentDocument(prev => prev ? { ...prev, ...updates, lastPlayed: new Date() } : null);
    }
  }, [currentDocument]);

  const deleteDocument = useCallback((id: string) => {
    setDocuments(prev => prev.filter(doc => doc.id !== id));
    if (currentDocument?.id === id) {
      setCurrentDocument(null);
    }
  }, [currentDocument]);

  const selectDocument = useCallback((id: string) => {
    const doc = documents.find(d => d.id === id);
    if (doc) {
      setCurrentDocument(doc);
    }
  }, [documents]);

  const getContinueListening = useCallback(() => {
    return documents
      .filter(doc => doc.lastPlayed)
      .sort((a, b) => (b.lastPlayed?.getTime() || 0) - (a.lastPlayed?.getTime() || 0))
      .slice(0, 5);
  }, [documents]);

  return {
    documents,
    currentDocument,
    addDocument,
    updateDocument,
    deleteDocument,
    selectDocument,
    getContinueListening,
    setCurrentDocument,
  };
}
