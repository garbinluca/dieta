'use client';

import RichTextEditor from 'react-simple-wysiwyg';

interface WysiwygEditorProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

export default function WysiwygEditor({ value, onChange, placeholder }: WysiwygEditorProps) {
  return (
    <div className="border border-gray-300 rounded-lg overflow-hidden">
      <RichTextEditor 
        value={value} 
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
      />
    </div>
  );
}