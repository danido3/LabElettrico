# Installazione della libreria "Laboratorio elettrico (IT)" per QElectroTech
# - copia elements\1_LabElettrico nella collezione utente
# - aggiorna in qet_labels.xml SOLO le sigle di 1_LabElettrico, lasciando le altre
$ErrorActionPreference = 'Stop'
$qui  = Split-Path -Parent $MyInvocation.MyCommand.Path
$src  = Join-Path $qui 'elements'
$dest = Join-Path $env:APPDATA 'QElectroTech\QElectroTech\elements'
$LIB  = '1_LabElettrico'
function Fine($codice) { Read-Host ' Invio per chiudere'; exit $codice }
function Errore($msg) { Write-Host ''; Write-Host (' ERRORE: ' + $msg) -ForegroundColor Red; Fine 1 }

Write-Host ''
Write-Host ' Laboratorio elettrico (IT) - installazione per QElectroTech' -ForegroundColor Cyan
Write-Host ' ============================================================'

# 0) controlli preliminari, prima di toccare qualsiasi file
if (-not (Test-Path -LiteralPath (Join-Path $src $LIB))) { Errore 'non trovo elements\1_LabElettrico. Estrai prima tutto lo zip e lancia INSTALLA.bat dalla cartella estratta.' }
$nuovo = Join-Path $src 'qet_labels.xml'
try {
    $n = New-Object System.Xml.XmlDocument; $n.Load($nuovo)
} catch { Errore ('il qet_labels.xml del pacchetto non e'' leggibile: ' + $_.Exception.Message) }
$catNuova = $n.DocumentElement.SelectSingleNode("category[@name='$LIB']")
if ($n.DocumentElement.Name -ne 'labels' -or $catNuova -eq $null) { Errore 'il qet_labels.xml del pacchetto non contiene le sigle della libreria: pacchetto danneggiato.' }
while (Get-Process -Name 'qelectrotech' -ErrorAction SilentlyContinue) {
    Read-Host ' QElectroTech e'' aperto: chiudilo e premi Invio'
}

# 1) simboli
New-Item -ItemType Directory -Force -Path $dest | Out-Null
$out = robocopy (Join-Path $src $LIB) (Join-Path $dest $LIB) /E /R:2 /W:2 /NDL /NJH /NJS /NP
$rc = $LASTEXITCODE
if ($rc -ge 8) {
    $out | Where-Object { $_ -match 'ERRORE|ERROR' } | ForEach-Object { Write-Host ('   ' + $_.Trim()) }
    Errore ("copia dei simboli non riuscita (codice robocopy $rc). Le sigle non sono state modificate.")
}
Write-Host (' - simboli copiati in ' + (Join-Path $dest $LIB))

# 2) sigle
$utente = Join-Path $dest 'qet_labels.xml'
if (-not (Test-Path -LiteralPath $utente)) {
    Copy-Item -LiteralPath $nuovo -Destination $utente
    Write-Host ' - sigle installate (qet_labels.xml nuovo)'
} else {
    $backup = Join-Path $dest ('qet_labels_backup_' + (Get-Date -Format 'yyyyMMdd-HHmmss-fff') + '.xml')
    Copy-Item -LiteralPath $utente -Destination $backup
    $u = New-Object System.Xml.XmlDocument
    $leggibile = $true
    try { $u.Load($utente) } catch { $leggibile = $false }
    if (-not $leggibile -or $u.DocumentElement -eq $null -or $u.DocumentElement.Name -ne 'labels') {
        # file vuoto, danneggiato o di formato diverso: si usa quello della libreria
        Copy-Item -LiteralPath $nuovo -Destination $utente -Force
        Write-Host ' - il tuo qet_labels.xml non era leggibile: e'' stato sostituito con quello della libreria' -ForegroundColor Yellow
    } else {
        foreach ($v in @($u.DocumentElement.SelectNodes("category[@name='$LIB']"))) { [void]$u.DocumentElement.RemoveChild($v) }
        [void]$u.DocumentElement.AppendChild($u.ImportNode($catNuova, $true))
        # scrittura su file temporaneo e poi sostituzione: il file non resta mai a meta'
        $tmp = $utente + '.tmp'
        $set = New-Object System.Xml.XmlWriterSettings
        $set.Indent = $true; $set.IndentChars = '  '; $set.Encoding = New-Object System.Text.UTF8Encoding($false)
        $w = [System.Xml.XmlWriter]::Create($tmp, $set)
        try { $u.Save($w) } finally { $w.Close() }
        Move-Item -LiteralPath $tmp -Destination $utente -Force
        Write-Host ' - sigle di 1_LabElettrico aggiornate; le altre sigle sono rimaste come prima'
    }
    Write-Host ('   copia di sicurezza del file precedente: ' + (Split-Path $backup -Leaf))
}
Write-Host ''
Write-Host ' Fatto. Apri QElectroTech: la libreria e'' in Collezioni > Collezione utente >' -ForegroundColor Green
Write-Host ' "1 - Laboratorio elettrico (IT)".' -ForegroundColor Green
Fine 0
