$files = @("index.html", "appointments.html", "query.html")
foreach ($file in $files) {
    if (Test-Path $file) {
        $content = Get-Content $file -Raw
        $content = $content.Replace("text-slate-100", "text-slate-900")
        $content = $content.Replace("text-slate-200", "text-slate-800")
        $content = $content.Replace("text-slate-300", "text-slate-700")
        $content = $content.Replace("text-slate-400", "text-slate-700")
        $content = $content.Replace("text-slate-50", "text-slate-900")
        $content = $content.Replace("text-slate-500", "text-slate-900")
        $content = $content.Replace("bg-slate-900/70", "bg-white/80")
        $content = $content.Replace("bg-slate-900/60", "bg-white/60")
        $content = $content.Replace("bg-slate-900/80", "bg-white/90")
        $content = $content.Replace("bg-slate-800/80", "bg-white/90")
        $content = $content.Replace("bg-slate-900", "bg-white")
        $content = $content.Replace("bg-slate-800", "bg-slate-100")
        $content = $content.Replace("border-white/10", "border-slate-300/50")
        $content = $content.Replace("border-white/20", "border-slate-300/60")
        $content = $content.Replace("text-white", "text-slate-900")
        $content = $content.Replace("text-hc-accent", "text-hc-blue")
        $content = $content.Replace("bg-hc-accent", "bg-hc-blue")
        Set-Content -Path $file -Value $content -Encoding UTF8
        Write-Host "Updated $file"
    } else {
        Write-Host "File not found: $file"
    }
}
