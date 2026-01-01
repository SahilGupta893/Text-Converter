import { useState } from 'react'
import './App.css'
import toast from 'react-hot-toast'
import { Toaster } from 'react-hot-toast'
import { SpeedInsights } from '@vercel/speed-insights/react'

function App() {
  const [isEncryptMode, setIsEncryptMode] = useState(true)
  const [incryptInput,setEncryptInput] = useState("")
  const [encryptResult,setEncryptResult] = useState("")
  const [decryptInput,setDecryptInput] = useState("")
  const [decryptResult,setDecryptResult] = useState("")

  const encryptResultFun =() => {
    if(!incryptInput){
      toast.error("Plz write some Text")
    }
    try {
      const encoded = btoa(incryptInput);
      setEncryptResult(encoded)
    } catch (error) {
      toast.error("something went wrong")
    }
  }


  const decryptResultFun = () => {
    if(!decryptInput){
      toast.error("Plz write encripted text")
      return
    }
    try {
      const decoded = atob(decryptInput);
      setDecryptResult(decoded)
    } catch (error) {
      toast.error("matching failed! plz write Encrypted text")
    }
  }


  const encryptCopy = () => {
    if(!encryptResult){
      toast.error("Copy failed! Text not found")
      return
    }
    navigator.clipboard.writeText(encryptResult)
    toast.success("Text was copied!")
  }


  const decryptCopy = () => {
    if(!decryptResult){
      toast.error("Copy failed! Text not found")
      return
    }
    navigator.clipboard.writeText(decryptResult)
    toast.success("Text was copied!")
  }
 
  const encryption = () => {
    setIsEncryptMode(true)
  }

  const decryption = () => {
    setIsEncryptMode(false)
  }
  
  

  return (
    <>
    <Toaster />
    <SpeedInsights />
    <div className='app-container'>
      {/* Animated Background */}
      <div className='animated-bg'>
        <div className='bg-shape shape-1'></div>
        <div className='bg-shape shape-2'></div>
        <div className='bg-shape shape-3'></div>
        <div className='bg-shape shape-4'></div>
        <div className='bg-shape shape-5'></div>
      </div>

      <div className='content-wrapper'>
        {/* Header with Mode Toggle */}
        <div className='header-container'>
          <h1 className='main-title'>Text Converter</h1>
          <div className='mode-toggle'>
            <button 
              className={`mode-btn ${isEncryptMode ? 'active encrypt-active' : ''}`}
              onClick={encryption}>
              <span className='btn-icon'>🔒</span>
              <span>Encryption</span>
            </button>
            <button 
              className={`mode-btn ${!isEncryptMode ? 'active decrypt-active' : ''}`}
              onClick={decryption}>
              <span className='btn-icon'>🔓</span>
              <span>Decryption</span>
            </button>
          </div>
        </div>

        {/* Encryption Section */}
        <div className={`section-container ${isEncryptMode ? 'show' : 'hide'}`}>
          <div className='section-header'>
            <h2 className='section-title encrypt-title'>
              <span className='title-icon'>🔒</span>
              Encryption
            </h2>
          </div>
          <div className='cards-container'>
            <div className='input-card encrypt-card'>
              <label className='card-label'>Enter Text to Encrypt</label>
              <textarea 
                name="input" 
                placeholder='Type your text here...' 
                className='input-textarea encrypt-textarea' 
                value={incryptInput}
                onChange={(e) => setEncryptInput(e.target.value)}>
              </textarea> 
              <button 
                className='action-btn encrypt-btn'
                onClick={encryptResultFun}>
                <span>Encrypt</span>
                <span className='btn-arrow'>→</span>
              </button>
            </div>
            <div className='output-card encrypt-card'>
              <label className='card-label'>Encrypted Result</label>
              <textarea 
                readOnly 
                value={encryptResult} 
                className='output-textarea encrypt-textarea'
                placeholder='Encrypted text will appear here...'>
              </textarea> 
              <button 
                className='copy-btn encrypt-copy-btn' 
                onClick={encryptCopy}>
                <span className='copy-icon'>📋</span>
                <span>Copy</span>
              </button>
            </div>
          </div>
        </div>

        {/* Decryption Section */}
        <div className={`section-container ${!isEncryptMode ? 'show' : 'hide'}`}>
          <div className='section-header'>
            <h2 className='section-title decrypt-title'>
              <span className='title-icon'>🔓</span>
              Decryption
            </h2>
          </div>
          <div className='cards-container'>
            <div className='input-card decrypt-card'>
              <label className='card-label'>Enter Encrypted Text</label>
              <textarea 
                name="input" 
                id="Dinput" 
                placeholder='Paste encrypted text here...' 
                className='input-textarea decrypt-textarea' 
                value={decryptInput}
                onChange={(e) => setDecryptInput(e.target.value)}>
              </textarea> 
              <button 
                className='action-btn decrypt-btn'
                onClick={decryptResultFun}>
                <span>Decrypt</span>
                <span className='btn-arrow'>→</span>
              </button>
            </div>
            <div className='output-card decrypt-card'>
              <label className='card-label'>Decrypted Result</label>
              <textarea 
                readOnly 
                value={decryptResult} 
                className='output-textarea decrypt-textarea'
                placeholder='Decrypted text will appear here...'>
              </textarea> 
              <button 
                className='copy-btn decrypt-copy-btn' 
                onClick={decryptCopy}>
                <span className='copy-icon'>📋</span>
                <span>Copy</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
    </>
  )
}

export default App
