import { Download } from 'lucide-react'
import { useEffect, useState } from 'react'

export function DocumentToolbar({ pdfFile }: { pdfFile: string }) {
  const path = `${import.meta.env.BASE_URL}pdf/${pdfFile}`
  const [availablePath, setAvailablePath] = useState<string>()

  useEffect(() => {
    if (!import.meta.env.PROD) return
    const controller = new AbortController()

    fetch(path, { method: 'HEAD', signal: controller.signal })
      .then((response) => {
        if (response.ok && response.headers.get('content-type')?.split(';')[0] === 'application/pdf') {
          setAvailablePath(path)
        }
      })
      .catch(() => {
        // Keep the control disabled when the file cannot be reached.
      })

    return () => controller.abort()
  }, [path])

  const label = (
    <>
      <span className="document-export-icon"><Download aria-hidden="true" size={18} /></span>
      <span>Export PDF</span>
    </>
  )

  return (
    <div className="document-toolbar">
      {availablePath === path ? (
        <a className="document-export" href={path} download={pdfFile} lang="en">{label}</a>
      ) : (
        <button className="document-export" type="button" disabled lang="en"
          aria-description="PDF가 포함된 빌드에서 다운로드할 수 있습니다.">{label}</button>
      )}
    </div>
  )
}
