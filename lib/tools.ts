import { Calculator, Clock3, Percent, Scale, FileText, Code2, QrCode, ArrowLeftRight, Image as ImageIcon, FileStack, Hash, Wallet, GraduationCap, Images } from 'lucide-react'

export const categories = ['All tools', 'Calculators', 'Text Tools', 'Converters', 'Image Tools', 'PDF Tools', 'Generators'] as const
export type Category = typeof categories[number]

export const tools = [
  { slug:'percentage-calculator', name:'Percentage Calculator', description:'Find a percentage of a number, or work out what percentage one number is of another.', category:'Calculators', icon:Percent, tag:'Popular', keywords:'percentage percent maths math' },
  { slug:'age-calculator', name:'Age Calculator', description:'Calculate an exact age in years, months and days from a date of birth.', category:'Calculators', icon:Clock3, keywords:'birthday date years' },
  { slug:'discount-calculator', name:'Discount Calculator', description:'Calculate sale prices and see exactly how much you save.', category:'Calculators', icon:Calculator, keywords:'sale offer savings price' },
  { slug:'emi-calculator', name:'EMI Calculator', description:'Estimate monthly loan payments, total interest and repayment amount.', category:'Calculators', icon:Scale, keywords:'loan interest monthly payment' },
  { slug:'gst-calculator', name:'GST Calculator', description:'Calculate GST amounts and prices inclusive or exclusive of tax.', category:'Calculators', icon:Calculator, keywords:'tax india goods services' },
  { slug:'salary-calculator', name:'Salary Calculator', description:'Estimate monthly and annual take-home pay from a simple salary figure.', category:'Calculators', icon:Wallet, keywords:'income ctc pay' },
  { slug:'cgpa-calculator', name:'CGPA Calculator', description:'Calculate your weighted CGPA from subject grade points and credits on a 10-point scale.', category:'Calculators', icon:GraduationCap, keywords:'sgpa gpa grade point credits college university' },
  { slug:'word-counter', name:'Word Counter', description:'Count words, characters, sentences and estimated reading time.', category:'Text Tools', icon:FileText, tag:'Popular', keywords:'text writing count' },
  { slug:'character-counter', name:'Character Counter', description:'Count characters with and without spaces for posts and descriptions.', category:'Text Tools', icon:Hash, keywords:'text length social media' },
  { slug:'case-converter', name:'Case Converter', description:'Convert text to uppercase, lowercase, title case or sentence case.', category:'Text Tools', icon:Code2, keywords:'uppercase lowercase title sentence' },
  { slug:'unit-converter', name:'Unit Converter', description:'Convert common length, weight and temperature measurements.', category:'Converters', icon:ArrowLeftRight, keywords:'measurement cm kg celsius' },
  { slug:'image-resizer', name:'Image Resizer', description:'Resize JPG, PNG and WebP images to the dimensions you need.', category:'Image Tools', icon:ImageIcon, keywords:'photo picture dimensions pixels' },
  { slug:'image-compressor', name:'Image Compressor', description:'Reduce image file size in your browser while balancing quality.', category:'Image Tools', icon:ImageIcon, keywords:'photo optimize reduce size' },
  { slug:'jpg-to-png', name:'JPG to PNG Converter', description:'Convert JPG images to PNG format directly in your browser.', category:'Image Tools', icon:ImageIcon, keywords:'jpeg convert format' },
  { slug:'merge-pdf', name:'Merge PDF', description:'Combine multiple PDF files into one document.', category:'PDF Tools', icon:FileStack, keywords:'join combine documents' },
  { slug:'split-pdf', name:'Split PDF', description:'Extract selected pages from a PDF into a new file.', category:'PDF Tools', icon:FileText, keywords:'extract pages document' },
  { slug:'images-to-pdf', name:'Images to PDF', description:'Combine multiple JPG, PNG or WebP images into one downloadable PDF.', category:'PDF Tools', icon:Images, keywords:'photo picture convert jpg png pdf' },
  { slug:'qr-code-generator', name:'QR Code Generator', description:'Create a downloadable QR code from a website link or text.', category:'Generators', icon:QrCode, keywords:'barcode link scan' },
] as const

export type Tool = typeof tools[number]
export function getTool(slug: string) { return tools.find((tool) => tool.slug === slug) }
