# Installazione della libreria "Laboratorio elettrico (IT)" per QElectroTech
# - copia elements\1_LabElettrico nella collezione utente
# - aggiorna in qet_labels.xml SOLO le sigle di 1_LabElettrico, lasciando le altre
$ErrorActionPreference = 'Stop'
$qui  = Split-Path -Parent $MyInvocation.MyCommand.Path
$src  = Join-Path $qui 'elements'
$dest = Join-Path $env:APPDATA 'QElectroTech\QElectroTech\elements'
Write-Host ''
Write-Host ' Laboratorio elettrico (IT) - installazione per QElectroTech' -ForegroundColor Cyan
Write-Host ' ============================================================'
if (-not (Test-Path -LiteralPath (Join-Path $src '1_LabElettrico'))) {
    Write-Host ' ERRORE: non trovo elements\1_LabElettrico. Estrai prima tutto lo zip.' -ForegroundColor Red
    Read-Host ' Invio per chiudere'; exit 1
}
while (Get-Process -Name 'qelectrotech' -ErrorAction SilentlyContinue) {
    Read-Host ' QElectroTech e'' aperto: chiudilo e premi Invio'
}
New-Item -ItemType Directory -Force -Path $dest | Out-Null
# 1) simboli
robocopy (Join-Path $src '1_LabElettrico') (Join-Path $dest '1_LabElettrico') /E /NFL /NDL /NJH /NJS /NP | Out-Null
if ($LASTEXITCODE -ge 8) { Write-Host ' ERRORE nella copia dei simboli.' -ForegroundColor Red; Read-Host ' Invio per chiudere'; exit 1 }
Write-Host ' - simboli copiati in' $dest
# 2) sigle
$nuovo = Join-Path $src 'qet_labels.xml'
$utente = Join-Path $dest 'qet_labels.xml'
if (-not (Test-Path -LiteralPath $utente)) {
    Copy-Item -LiteralPath $nuovo -Destination $utente
    Write-Host ' - sigle installate (qet_labels.xml nuovo)'
} else {
    $backup = Join-Path $dest ('qet_labels_backup_' + (Get-Date -Format 'yyyyMMdd-HHmmss') + '.xml')
    Copy-Item -LiteralPath $utente -Destination $backup
    $u = New-Object System.Xml.XmlDocument; $u.PreserveWhitespace = $false; $u.Load($utente)
    $n = New-Object System.Xml.XmlDocument; $n.Load($nuovo)
    $vecchie = @($u.DocumentElement.SelectNodes("category[@name='1_LabElettrico']"))
    foreach ($v in $vecchie) { [void]$u.DocumentElement.RemoveChild($v) }
    foreach ($c in $n.DocumentElement.SelectNodes("category[@name='1_LabElettrico']")) {
        [void]$u.DocumentElement.AppendChild($u.ImportNode($c, $true))
    }
    $set = New-Object System.Xml.XmlWriterSettings
    $set.Indent = $true; $set.IndentChars = '  '; $set.Encoding = New-Object System.Text.UTF8Encoding($false)
    $w = [System.Xml.XmlWriter]::Create($utente, $set); $u.Save($w); $w.Close()
    Write-Host ' - sigle di 1_LabElettrico aggiornate; le altre sigle sono rimaste come prima'
    Write-Host '   (copia di sicurezza:' (Split-Path $backup -Leaf) ')'
}
Write-Host ''
Write-Host ' Fatto. Apri QElectroTech: la libreria e'' in Collezioni > Collezione utente >' -ForegroundColor Green
Write-Host ' "1 - Laboratorio elettrico (IT)".' -ForegroundColor Green
Read-Host ' Invio per chiudere'
