'use client'
import { ChangeEvent, useMemo, useState } from 'react'
import { Download, FileImage, FilePlus2, LoaderCircle, RefreshCw, Upload, X, Copy, Check, QrCode, Zap, ShieldCheck, Plus, ChevronUp, ChevronDown, Trash2 } from 'lucide-react'
import { PDFDocument } from 'pdf-lib'
import QRCode from 'qrcode'

type Props = { slug: string; name: string }
type Output = { url: string; filename: string; note?: string; kind?: 'image' | 'qr' }
type SubjectRow = { id: number; subject: string; credits: string; grade: string }

function saveBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url; link.download = filename; document.body.appendChild(link); link.click(); link.remove()
  window.setTimeout(() => URL.revokeObjectURL(url), 30000)
}
function formatBytes(bytes: number) {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`
}
function loadImage(file: File): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file)
    const image = new Image()
    image.onload = () => { URL.revokeObjectURL(url); resolve(image) }
    image.onerror = () => { URL.revokeObjectURL(url); reject(new Error('This image could not be opened. Try a JPG, PNG or WebP file.')) }
    image.src = url
  })
}

export default function ToolWorkspace({ slug, name }: Props) {
  const [first, setFirst] = useState('')
  const [second, setSecond] = useState('')
  const [third, setThird] = useState('')
  const [text, setText] = useState('')
  const [birthDate, setBirthDate] = useState('')
  const [files, setFiles] = useState<File[]>([])
  const [output, setOutput] = useState<Output | null>(null)
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const [copied, setCopied] = useState(false)
  const [unitType, setUnitType] = useState('length')
  const [fromUnit, setFromUnit] = useState('km')
  const [toUnit, setToUnit] = useState('mi')
  const [gstMode, setGstMode] = useState('add')
  const [gstRate, setGstRate] = useState('18')
  const [caseMode, setCaseMode] = useState('upper')
  const [quality, setQuality] = useState('0.75')
  const [pages, setPages] = useState('1')
  const [qrUrl, setQrUrl] = useState('')
  const [subjectRows, setSubjectRows] = useState<SubjectRow[]>([{ id: 1, subject: 'Subject 1', credits: '3', grade: '10' }, { id: 2, subject: 'Subject 2', credits: '3', grade: '9' }, { id: 3, subject: 'Subject 3', credits: '4', grade: '8' }])
  const [nextSubjectId, setNextSubjectId] = useState(4)

  const clearOutput = () => { setOutput(null); setError('') }
  const setInputFiles = (event: ChangeEvent<HTMLInputElement>) => { const chosen = Array.from(event.target.files || []); setFiles(chosen); clearOutput(); event.target.value = '' }
  const downloadOutput = () => { if (!output) return; const link = document.createElement('a'); link.href = output.url; link.download = output.filename; document.body.appendChild(link); link.click(); link.remove() }
  const run = async () => {
    setError(''); setOutput(null); setBusy(true)
    try {
      if (slug === 'percentage-calculator') {
        const a = Number(first), b = Number(second); if (first === '' || second === '' || !Number.isFinite(a + b)) throw new Error('Enter both numbers to calculate.')
        setOutput({ url: '', filename: '', note: `${b}% of ${a} = ${(a * b / 100).toLocaleString(undefined, { maximumFractionDigits: 6 })}` })
      } else if (slug === 'discount-calculator') {
        const price = Number(first), discount = Number(second); if (first === '' || second === '' || price < 0 || discount < 0 || discount > 100) throw new Error('Enter a valid price and a discount between 0 and 100%.')
        setOutput({ url: '', filename: '', note: `Final price: ₹${(price * (1 - discount / 100)).toFixed(2)} · You save: ₹${(price * discount / 100).toFixed(2)}` })
      } else if (slug === 'emi-calculator') {
        const principal = Number(first), annualRate = Number(second), years = Number(third); if (!(principal > 0) || annualRate < 0 || !(years > 0)) throw new Error('Enter a loan amount, a non-negative annual interest rate and a loan term.')
        const months = Math.round(years * 12), monthlyRate = annualRate / 1200
        const emi = monthlyRate === 0 ? principal / months : principal * monthlyRate * Math.pow(1 + monthlyRate, months) / (Math.pow(1 + monthlyRate, months) - 1)
        setOutput({ url: '', filename: '', note: `Monthly EMI: ₹${emi.toFixed(2)} · Total payment: ₹${(emi * months).toFixed(2)} · Total interest: ₹${(emi * months - principal).toFixed(2)}` })
      } else if (slug === 'gst-calculator') {
        const amount = Number(first), rate = Number(gstRate); if (first === '' || amount < 0) throw new Error('Enter a valid amount.')
        const tax = gstMode === 'add' ? amount * rate / 100 : amount - amount / (1 + rate / 100)
        setOutput({ url: '', filename: '', note: gstMode === 'add' ? `GST (${rate}%): ₹${tax.toFixed(2)} · Total with GST: ₹${(amount + tax).toFixed(2)}` : `GST included (${rate}%): ₹${tax.toFixed(2)} · Base amount: ₹${(amount - tax).toFixed(2)}` })
      } else if (slug === 'salary-calculator') {
        const annual = Number(first); if (first === '' || annual < 0) throw new Error('Enter a valid annual salary or CTC.')
        setOutput({ url: '', filename: '', note: `Estimated monthly gross: ₹${(annual / 12).toLocaleString('en-IN', { maximumFractionDigits: 2 })}. This is before tax, PF and other deductions.` })
      } else if (slug === 'cgpa-calculator') {
        if (!subjectRows.length) throw new Error('Add at least one subject to calculate your CGPA.')
        const validRows = subjectRows.map(row => ({ credits: Number(row.credits), grade: Number(row.grade) }))
        if (validRows.some(row => !Number.isFinite(row.credits) || row.credits <= 0 || !Number.isFinite(row.grade) || row.grade < 0 || row.grade > 10)) throw new Error('Enter positive credits and grade points between 0 and 10 for every subject.')
        const totalCredits = validRows.reduce((sum, row) => sum + row.credits, 0)
        const weightedPoints = validRows.reduce((sum, row) => sum + row.credits * row.grade, 0)
        const cgpa = weightedPoints / totalCredits
        setOutput({ url: '', filename: '', note: `Your CGPA: ${cgpa.toFixed(2)} / 10 · Total credits: ${totalCredits} · Subjects: ${validRows.length}` })
      } else if (slug === 'age-calculator') {
        if (!birthDate) throw new Error('Choose your date of birth.')
        const born = new Date(`${birthDate}T00:00:00`), now = new Date(); if (born > now) throw new Error('Date of birth cannot be in the future.')
        let years = now.getFullYear() - born.getFullYear(), months = now.getMonth() - born.getMonth(), days = now.getDate() - born.getDate()
        if (days < 0) { months--; days += new Date(now.getFullYear(), now.getMonth(), 0).getDate() }
        if (months < 0) { years--; months += 12 }
        setOutput({ url: '', filename: '', note: `${years} years · ${months} months · ${days} days` })
      } else if (slug === 'word-counter' || slug === 'character-counter') {
        const words = text.trim() ? text.trim().split(/\s+/).length : 0, sentences = text.trim() ? (text.match(/[.!?]+(?=\s|$)/g) || []).length : 0
        setOutput({ url: '', filename: '', note: slug === 'word-counter' ? `${words} words · ${text.length} characters · ${text.replace(/\s/g, '').length} characters without spaces · ${sentences} sentences · ${Math.max(0, Math.ceil(words / 200))} min read` : `${text.length} characters including spaces · ${text.replace(/\s/g, '').length} characters without spaces` })
      } else if (slug === 'case-converter') {
        const converted = caseMode === 'upper' ? text.toUpperCase() : caseMode === 'lower' ? text.toLowerCase() : caseMode === 'title' ? text.toLowerCase().replace(/\b\w/g, char => char.toUpperCase()) : text.toLowerCase().replace(/(^\s*\w|[.!?]\s+\w)/g, char => char.toUpperCase())
        setOutput({ url: '', filename: '', note: converted || 'Enter some text to convert.' })
      } else if (slug === 'unit-converter') {
        const value = Number(first); if (first === '' || !Number.isFinite(value)) throw new Error('Enter a valid value.')
        const tables: Record<string, Record<string, number>> = { length: { km:1000, m:1, cm:0.01, mm:0.001, mi:1609.344, ft:0.3048, in:0.0254 }, weight: { kg:1, g:0.001, mg:0.000001, lb:0.45359237, oz:0.0283495231 } }
        let converted: number
        if (unitType === 'temperature') converted = fromUnit === toUnit ? value : fromUnit === 'C' && toUnit === 'F' ? value * 9 / 5 + 32 : fromUnit === 'F' && toUnit === 'C' ? (value - 32) * 5 / 9 : fromUnit === 'C' && toUnit === 'K' ? value + 273.15 : fromUnit === 'K' && toUnit === 'C' ? value - 273.15 : fromUnit === 'F' && toUnit === 'K' ? (value - 32) * 5 / 9 + 273.15 : (value - 273.15) * 9 / 5 + 32
        else { const table = tables[unitType]; converted = value * table[fromUnit] / table[toUnit] }
        setOutput({ url: '', filename: '', note: `${value} ${fromUnit} = ${Number(converted.toFixed(8)).toLocaleString()} ${toUnit}` })
      } else if (slug === 'qr-code-generator') {
        if (!text.trim()) throw new Error('Enter a website address or text first.')
        const dataUrl = await QRCode.toDataURL(text.trim(), { width: 640, margin: 2, color: { dark: '#14213a', light: '#ffffff' }, errorCorrectionLevel: 'M' })
        setQrUrl(dataUrl); setOutput({ url: dataUrl, filename: 'quickkit-qr-code.png', kind: 'qr', note: 'Your QR code is ready to download.' })
      } else if (slug === 'image-resizer' || slug === 'image-compressor' || slug === 'jpg-to-png') {
        const file = files[0]; if (!file) throw new Error('Choose an image file first.')
        if (!file.type.startsWith('image/')) throw new Error('Please select an image file.')
        if (file.size > 25 * 1024 * 1024) throw new Error('Please choose an image smaller than 25 MB.')
        const image = await loadImage(file); const canvas = document.createElement('canvas')
        let width = image.naturalWidth, height = image.naturalHeight
        if (slug === 'image-resizer') { width = Math.max(1, Math.round(Number(first))); height = Math.max(1, Math.round(Number(second))); if (!first || !second || width > 8000 || height > 8000) throw new Error('Enter valid dimensions up to 8000 × 8000 pixels.') }
        canvas.width = width; canvas.height = height
        const context = canvas.getContext('2d'); if (!context) throw new Error('Your browser could not process this image.')
        const mime = slug === 'jpg-to-png' ? 'image/png' : slug === 'image-compressor' ? 'image/jpeg' : (file.type === 'image/png' ? 'image/png' : 'image/jpeg')
        if (mime === 'image/jpeg') { context.fillStyle = '#ffffff'; context.fillRect(0, 0, width, height) }
        context.drawImage(image, 0, 0, width, height)
        if (width > 8000 || height > 8000) throw new Error('This image is too large to process safely. Maximum output dimensions are 8000 × 8000 pixels.')
        const blob: Blob = await new Promise((resolve, reject) => canvas.toBlob(value => value ? resolve(value) : reject(new Error('Could not create the processed image.')), mime, slug === 'image-compressor' ? Number(quality) : 0.92))
        const extension = mime === 'image/png' ? 'png' : 'jpg'; const url = URL.createObjectURL(blob)
        const saved = slug === 'image-compressor' ? `Original: ${formatBytes(file.size)} · New size: ${formatBytes(blob.size)} · Reduced by ${Math.max(0, Math.round((1 - blob.size / file.size) * 100))}%` : `Output dimensions: ${width} × ${height} px · File size: ${formatBytes(blob.size)}`
        setOutput({ url, filename: `${file.name.replace(/\.[^.]+$/, '')}-quickkit.${extension}`, note: saved, kind: 'image' })
      } else if (slug === 'images-to-pdf') {
        if (!files.length) throw new Error('Choose at least one image to create a PDF.')
        if (files.length > 40) throw new Error('Please select up to 40 images at a time.')
        if (files.some(file => !file.type.startsWith('image/'))) throw new Error('Please select only image files.')
        if (files.some(file => file.size > 20 * 1024 * 1024)) throw new Error('Each image must be smaller than 20 MB.')
        const pdf = await PDFDocument.create()
        for (const file of files) {
          const image = await loadImage(file)
          const canvas = document.createElement('canvas')
          canvas.width = image.naturalWidth; canvas.height = image.naturalHeight
          const context = canvas.getContext('2d')
          if (!context) throw new Error('Your browser could not process one of the images.')
          context.fillStyle = '#ffffff'; context.fillRect(0, 0, canvas.width, canvas.height)
          context.drawImage(image, 0, 0)
          const pngBytes = await new Promise<ArrayBuffer>((resolve, reject) => canvas.toBlob(blob => blob ? blob.arrayBuffer().then(resolve) : reject(new Error(`Could not process ${file.name}.`)), 'image/png'))
          const embedded = await pdf.embedPng(pngBytes)
          const landscape = embedded.width > embedded.height
          const pageWidth = landscape ? 842 : 595, pageHeight = landscape ? 595 : 842, margin = 28
          const scale = Math.min((pageWidth - margin * 2) / embedded.width, (pageHeight - margin * 2) / embedded.height)
          const drawWidth = embedded.width * scale, drawHeight = embedded.height * scale
          const page = pdf.addPage([pageWidth, pageHeight])
          page.drawImage(embedded, { x: (pageWidth - drawWidth) / 2, y: (pageHeight - drawHeight) / 2, width: drawWidth, height: drawHeight })
        }
        const bytes = await pdf.save()
        const blob = new Blob([bytes as BlobPart], { type: 'application/pdf' })
        const url = URL.createObjectURL(blob)
        setOutput({ url, filename: 'quickkit-images.pdf', note: `Created a PDF with ${files.length} image${files.length === 1 ? '' : 's'} in the order shown.` })
      } else if (slug === 'merge-pdf') {
        if (files.length < 2) throw new Error('Choose at least two PDF files to merge.')
        if (files.some(file => file.type !== 'application/pdf' && !file.name.toLowerCase().endsWith('.pdf'))) throw new Error('Only PDF files can be merged.')
        const merged = await PDFDocument.create()
        for (const file of files) { const source = await PDFDocument.load(await file.arrayBuffer()); const copied = await merged.copyPages(source, source.getPageIndices()); copied.forEach(page => merged.addPage(page)) }
        const bytes = await merged.save(); const blob = new Blob([bytes as BlobPart], { type: 'application/pdf' }); const url = URL.createObjectURL(blob)
        setOutput({ url, filename: 'quickkit-merged.pdf', note: `Merged ${files.length} files into one PDF (${merged.getPageCount()} pages).` })
      } else if (slug === 'split-pdf') {
        const file = files[0]; if (!file) throw new Error('Choose a PDF file first.')
        const source = await PDFDocument.load(await file.arrayBuffer()); const total = source.getPageCount()
        const indices = new Set<number>()
        for (const part of pages.split(',')) { const trimmed = part.trim(); if (!trimmed) continue; const range = trimmed.split('-').map(Number); if (range.length === 1 && Number.isInteger(range[0]) && range[0] >= 1 && range[0] <= total) indices.add(range[0] - 1); else if (range.length === 2 && Number.isInteger(range[0]) && Number.isInteger(range[1]) && range[0] >= 1 && range[1] >= range[0] && range[1] <= total) for (let page = range[0]; page <= range[1]; page++) indices.add(page - 1); else throw new Error(`Use page numbers between 1 and ${total}, e.g. 1, 3-5.`) }
        if (!indices.size) throw new Error('Enter at least one page number or range.')
        const extracted = await PDFDocument.create(); const copied = await extracted.copyPages(source, [...indices].sort((a,b)=>a-b)); copied.forEach(page => extracted.addPage(page))
        const bytes = await extracted.save(); const blob = new Blob([bytes as BlobPart], { type: 'application/pdf' }); const url = URL.createObjectURL(blob)
        setOutput({ url, filename: 'quickkit-extracted-pages.pdf', note: `Extracted ${indices.size} pages from a ${total}-page PDF.` })
      }
    } catch (caught) { setError(caught instanceof Error ? caught.message : 'Something went wrong. Please try again.') }
    finally { setBusy(false) }
  }

  const isImage = ['image-resizer','image-compressor','jpg-to-png'].includes(slug)
  const isPdf = ['merge-pdf','split-pdf'].includes(slug)
  const isImagesToPdf = slug === 'images-to-pdf'
  const isText = ['word-counter','character-counter','case-converter'].includes(slug)
  const isWorking = ['percentage-calculator','discount-calculator','emi-calculator','gst-calculator','salary-calculator','age-calculator','word-counter','character-counter','case-converter','unit-converter','qr-code-generator', 'image-resizer','image-compressor','jpg-to-png','merge-pdf','split-pdf','cgpa-calculator','images-to-pdf'].includes(slug)
  const nowDate = new Date()
  const today = `${nowDate.getFullYear()}-${String(nowDate.getMonth()+1).padStart(2,'0')}-${String(nowDate.getDate()).padStart(2,'0')}`
  const units = unitType === 'length' ? ['km','m','cm','mm','mi','ft','in'] : unitType === 'weight' ? ['kg','g','mg','lb','oz'] : ['C','F','K']
  const fileLabel = isPdf ? 'PDF document' : 'image'
  const textStats = useMemo(() => ({ words: text.trim() ? text.trim().split(/\s+/).length : 0, chars: text.length }), [text])

  if (!isWorking) return <div className="coming-soon"><h2>Tool coming soon</h2><p>This tool is part of the QuickKit roadmap.</p></div>
  return <div className="tool-form">
    {slug === 'percentage-calculator' && <><label>Number</label><input type="number" value={first} onChange={e=>{setFirst(e.target.value);clearOutput()}} placeholder="e.g. 250"/><label>Percentage (%)</label><input type="number" value={second} onChange={e=>{setSecond(e.target.value);clearOutput()}} placeholder="e.g. 15"/><p className="field-hint">We'll calculate the percentage amount for you.</p></>}
    {slug === 'discount-calculator' && <><label>Original price (₹)</label><input type="number" min="0" value={first} onChange={e=>{setFirst(e.target.value);clearOutput()}} placeholder="e.g. 1999"/><label>Discount (%)</label><input type="number" min="0" max="100" value={second} onChange={e=>{setSecond(e.target.value);clearOutput()}} placeholder="e.g. 20"/></>}
    {slug === 'emi-calculator' && <><label>Loan amount (₹)</label><input type="number" min="1" value={first} onChange={e=>{setFirst(e.target.value);clearOutput()}} placeholder="e.g. 500000"/><label>Annual interest rate (%)</label><input type="number" min="0" step="0.1" value={second} onChange={e=>{setSecond(e.target.value);clearOutput()}} placeholder="e.g. 8.5"/><label>Loan term (years)</label><input type="number" min="0.1" step="0.1" value={third} onChange={e=>{setThird(e.target.value);clearOutput()}} placeholder="e.g. 5"/></>}
    {slug === 'gst-calculator' && <><label>Amount (₹)</label><input type="number" min="0" value={first} onChange={e=>{setFirst(e.target.value);clearOutput()}} placeholder="Enter amount"/><label>GST rate</label><select value={gstRate} onChange={e=>{setGstRate(e.target.value);clearOutput()}}><option value="5">5%</option><option value="12">12%</option><option value="18">18%</option><option value="28">28%</option></select><label>Price type</label><select value={gstMode} onChange={e=>{setGstMode(e.target.value);clearOutput()}}><option value="add">Add GST to base amount</option><option value="included">GST already included in amount</option></select></>}
    {slug === 'salary-calculator' && <><label>Annual salary / CTC (₹)</label><input type="number" min="0" value={first} onChange={e=>{setFirst(e.target.value);clearOutput()}} placeholder="e.g. 600000"/><p className="field-hint">This gives a simple gross monthly estimate before deductions. It is not a tax or payslip calculator.</p></>}
    {slug === 'cgpa-calculator' && <><p className="field-hint">Enter each subject's credits and grade points. The calculator uses a credit-weighted average on a 10-point scale.</p><div className="cgpa-rows"><div className="cgpa-row cgpa-row-heading"><span>Subject</span><span>Credits</span><span>Grade point</span><span /></div>{subjectRows.map((row,index)=><div className="cgpa-row" key={row.id}><input aria-label={`Subject ${index+1} name`} value={row.subject} onChange={e=>{setSubjectRows(old=>old.map(item=>item.id===row.id?{...item,subject:e.target.value}:item));clearOutput()}} placeholder={`Subject ${index+1}`}/><input aria-label="Credits" type="number" min="0.1" step="0.1" value={row.credits} onChange={e=>{setSubjectRows(old=>old.map(item=>item.id===row.id?{...item,credits:e.target.value}:item));clearOutput()}} placeholder="Credits"/><input aria-label="Grade point out of 10" type="number" min="0" max="10" step="0.1" value={row.grade} onChange={e=>{setSubjectRows(old=>old.map(item=>item.id===row.id?{...item,grade:e.target.value}:item));clearOutput()}} placeholder="0–10"/><button className="icon-action" aria-label="Remove subject" disabled={subjectRows.length===1} onClick={()=>{setSubjectRows(old=>old.filter(item=>item.id!==row.id));clearOutput()}}><Trash2 size={16}/></button></div>)}</div><button className="add-row-btn" onClick={()=>{setSubjectRows(old=>[...old,{id:nextSubjectId,subject:`Subject ${old.length+1}`,credits:'3',grade:'8'}]);setNextSubjectId(id=>id+1);clearOutput()}}><Plus size={15}/> Add subject</button><p className="field-hint">Formula: CGPA = sum of (credits × grade points) ÷ total credits. Your institution's grading rules may differ.</p></>}
    {slug === 'age-calculator' && <><label>Date of birth</label><input type="date" max={today} value={birthDate} onChange={e=>{setBirthDate(e.target.value);clearOutput()}}/><p className="field-hint">Your age is calculated using today's date.</p></>}
    {isText && <><label>{slug === 'case-converter' ? 'Text to convert' : 'Your text'}</label><textarea rows={8} value={text} onChange={e=>{setText(e.target.value);clearOutput()}} placeholder="Type or paste your text here..."/><div className="live-stats"><span>{textStats.words} words</span><span>{textStats.chars} characters</span></div>{slug === 'case-converter' && <div className="case-actions">{[['upper','UPPERCASE'],['lower','lowercase'],['title','Title Case'],['sentence','Sentence case']].map(([value,label])=><button key={value} className={caseMode===value?'selected':''} onClick={()=>{setCaseMode(value);clearOutput()}}>{label}</button>)}</div>}</>}
    {slug === 'unit-converter' && <><label>Measurement type</label><select value={unitType} onChange={e=>{const next=e.target.value;setUnitType(next);setFromUnit(next==='length'?'km':next==='weight'?'kg':'C');setToUnit(next==='length'?'mi':next==='weight'?'lb':'F');clearOutput()}}><option value="length">Length</option><option value="weight">Weight</option><option value="temperature">Temperature</option></select><label>Value</label><input type="number" value={first} onChange={e=>{setFirst(e.target.value);clearOutput()}} placeholder="Enter value"/><div className="two-fields"><div><label>From</label><select value={fromUnit} onChange={e=>{setFromUnit(e.target.value);clearOutput()}}>{units.map(unit=><option key={unit}>{unit}</option>)}</select></div><div><label>To</label><select value={toUnit} onChange={e=>{setToUnit(e.target.value);clearOutput()}}>{units.map(unit=><option key={unit}>{unit}</option>)}</select></div></div></>}
    {slug === 'qr-code-generator' && <><label>Website URL or text</label><textarea rows={3} value={text} onChange={e=>{setText(e.target.value);clearOutput();setQrUrl('')}} placeholder="https://example.com or any text"/><p className="field-hint">For a website QR code, include https:// in the address.</p>{qrUrl && <div className="qr-preview"><img src={qrUrl} alt="Generated QR code"/><span>Scan to open your content</span></div>}</>}
    {isImage && <><label>Choose an image</label><label className="upload-zone" onDragOver={event=>event.preventDefault()} onDrop={event=>{event.preventDefault();setFiles(Array.from(event.dataTransfer.files));clearOutput()}}><input type="file" accept="image/jpeg,image/png,image/webp" onChange={setInputFiles}/><Upload size={24}/><strong>{files[0]?.name || 'Choose an image or drop it here'}</strong><span>JPG, PNG or WebP · Maximum 25 MB</span></label>{files[0] && <div className="selected-file"><FileImage size={18}/><span>{files[0].name} · {formatBytes(files[0].size)}</span><button onClick={()=>{setFiles([]);clearOutput()}} aria-label="Remove file"><X size={16}/></button></div>}{slug==='image-resizer' && <div className="two-fields"><div><label>Width (px)</label><input type="number" min="1" max="8000" value={first} onChange={e=>{setFirst(e.target.value);clearOutput()}} placeholder="Width"/></div><div><label>Height (px)</label><input type="number" min="1" max="8000" value={second} onChange={e=>{setSecond(e.target.value);clearOutput()}} placeholder="Height"/></div></div>}{slug==='image-compressor' && <><label>Image quality · {Math.round(Number(quality)*100)}%</label><input className="range-input" type="range" min="0.3" max="0.95" step="0.05" value={quality} onChange={e=>{setQuality(e.target.value);clearOutput()}}/><p className="field-hint">Lower quality usually creates a smaller file. Output is JPEG.</p></>}</>}
    {isImagesToPdf && <><label>Choose images (up to 40)</label><label className="upload-zone" onDragOver={event=>event.preventDefault()} onDrop={event=>{event.preventDefault();const dropped=Array.from(event.dataTransfer.files).filter(file=>file.type.startsWith('image/'));setFiles(dropped);clearOutput()}}><input type="file" accept="image/jpeg,image/png,image/webp" multiple onChange={setInputFiles}/><Upload size={24}/><strong>{files.length ? `${files.length} image${files.length>1?'s':''} selected` : 'Choose images or drop them here'}</strong><span>JPG, PNG or WebP · Up to 40 images · 20 MB each</span></label>{files.length>0 && <div className="file-list">{files.map((file,index)=><div className="selected-file" key={`${file.name}-${index}`}><FileImage size={17}/><span>{index+1}. {file.name} · {formatBytes(file.size)}</span><button title="Move up" aria-label={`Move ${file.name} up`} disabled={index===0} onClick={()=>{setFiles(old=>{const copy=[...old];[copy[index-1],copy[index]]=[copy[index],copy[index-1]];return copy});clearOutput()}}><ChevronUp size={16}/></button><button title="Move down" aria-label={`Move ${file.name} down`} disabled={index===files.length-1} onClick={()=>{setFiles(old=>{const copy=[...old];[copy[index+1],copy[index]]=[copy[index],copy[index+1]];return copy});clearOutput()}}><ChevronDown size={16}/></button><button onClick={()=>{setFiles(old=>old.filter((_,i)=>i!==index));clearOutput()}} aria-label={`Remove ${file.name}`}><X size={16}/></button></div>)}</div>}<p className="field-hint">Each image becomes one page. Images are fitted onto portrait or landscape A4 pages, and your selected order is preserved.</p></>}
    {isPdf && <><label>{slug==='merge-pdf'?'Choose PDF files (at least 2)':'Choose a PDF file'}</label><label className="upload-zone" onDragOver={event=>event.preventDefault()} onDrop={event=>{event.preventDefault();setFiles(Array.from(event.dataTransfer.files));clearOutput()}}><input type="file" accept="application/pdf,.pdf" multiple={slug==='merge-pdf'} onChange={setInputFiles}/><Upload size={24}/><strong>{files.length ? `${files.length} PDF file${files.length>1?'s':''} selected` : 'Choose PDF document'}</strong><span>{slug==='merge-pdf'?'Select multiple PDFs. They will be merged in the order shown.':'PDF files only'}</span></label>{files.length>0 && <div className="file-list">{files.map((file,index)=><div className="selected-file" key={`${file.name}-${index}`}><FilePlus2 size={17}/><span>{file.name} · {formatBytes(file.size)}</span><button onClick={()=>{setFiles(old=>old.filter((_,i)=>i!==index));clearOutput()}} aria-label={`Remove ${file.name}`}><X size={16}/></button></div>)}</div>}{slug==='split-pdf' && <><label>Pages to extract</label><input value={pages} onChange={e=>{setPages(e.target.value);clearOutput()}} placeholder="e.g. 1, 3-5, 8"/><p className="field-hint">Use page numbers separated by commas. Use a hyphen for a range.</p></>}</>}
    <button className="primary-btn action-btn" disabled={busy} onClick={run}>{busy?<><LoaderCircle className="spin" size={17}/> Processing...</>:<>{isImage||isPdf||isImagesToPdf?<RefreshCw size={16}/>:slug==='qr-code-generator'?<QrCode size={16}/>:<Zap size={16}/>} {isImage||isPdf||isImagesToPdf?(isImagesToPdf?'Create PDF':'Process file'):slug==='qr-code-generator'?'Generate QR code':'Calculate'}</>}</button>
    {error && <div className="error-box" role="alert">{error}</div>}
    {output && <div className="result-box"><span>RESULT</span><strong>{output.note}</strong>{output.url && <div className="result-actions">{output.kind==='qr' && <img className="result-image" src={output.url} alt="QR code result"/>}{output.kind==='image' && <img className="result-image image-result" src={output.url} alt="Processed image preview"/>}<button className="download-btn" onClick={downloadOutput}><Download size={16}/> Download {output.filename}</button></div>}{!output.url && slug==='case-converter' && <button className="copy-btn" onClick={async()=>{await navigator.clipboard?.writeText(output.note||'');setCopied(true);window.setTimeout(()=>setCopied(false),1600)}}>{copied?<Check size={14}/>:<Copy size={14}/>} {copied?'Copied':'Copy result'}</button>}</div>}
    <p className="privacy-hint"><ShieldCheck size={14}/> {isImage||isPdf||isImagesToPdf ? 'Your privacy matters. Files are processed directly in your browser and are not uploaded to QuickKit servers.' : 'Your entries are processed in this page and are not saved by QuickKit.'}</p>
  </div>
}
