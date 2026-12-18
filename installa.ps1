# Installazione della libreria "Laboratorio elettrico (IT)" per QElectroTech
# - copia nella collezione utente le sei cartelle della libreria (1_Schema_funzionale ... 6_Accessori_disegno)
# - sposta (non cancella) le stesse cartelle gia' installate e quelle delle versioni precedenti
#   in QElectroTech\LabElettrico_versioni_precedenti\<data>
# - aggiorna in qet_labels.xml le sigle di queste cartelle, lasciando le altre
# - copia gli script nel menu Script di QElectroTech
$ErrorActionPreference = 'Stop'
$qui  = Split-Path -Parent $MyInvocation.MyCommand.Path
$src  = Join-Path $qui 'elements'
$dest = Join-Path $env:APPDATA 'QElectroTech\QElectroTech\elements'
# cartelle della libreria (primo livello della collezione utente)
$CARTELLE = @('1_Schema_funzionale', '2_Schema_topografico_unifilare', '3_Schema_di_montaggio', '4_Pneumatica', '5_Trainer_laboratorio', '6_Accessori_disegno')
# cartelle delle versioni precedenti (1.x e prima prova della 2.0), sostituite da queste
$VECCHIE = @('1_LabElettrico', '2_Componenti', '3_Fronte_quadro', '5_Pneumatica', '8_Cataloghi_marche', 'LabElettrico')
function Fine($codice) { Read-Host ' Invio per chiudere'; exit $codice }
function Errore($msg) { Write-Host ''; Write-Host (' ERRORE: ' + $msg) -ForegroundColor Red; Fine 1 }

Write-Host ''
Write-Host ' Laboratorio elettrico (IT) - installazione per QElectroTech' -ForegroundColor Cyan
Write-Host ' ============================================================'

# 0) controlli preliminari, prima di toccare qualsiasi file
foreach ($cart in $CARTELLE) {
    if (-not (Test-Path -LiteralPath (Join-Path $src $cart))) { Errore ("non trovo elements\$cart. Estrai prima tutto lo zip e lancia INSTALLA.bat dalla cartella estratta.") }
}
$nSimboli = 0
foreach ($cart in $CARTELLE) { $nSimboli += @(Get-ChildItem -LiteralPath (Join-Path $src $cart) -Recurse -Filter '*.elmt' -File).Count }
if ($nSimboli -lt 1000) { Errore ('il pacchetto contiene solo ' + $nSimboli + ' simboli: pacchetto danneggiato.') }
$nuovo = Join-Path $src 'qet_labels.xml'
try {
    $n = New-Object System.Xml.XmlDocument; $n.Load($nuovo)
} catch { Errore ('il qet_labels.xml del pacchetto non e'' leggibile: ' + $_.Exception.Message) }
$cats = @($CARTELLE | ForEach-Object { $n.DocumentElement.SelectSingleNode("category[@name='$_']") } | Where-Object { $_ -ne $null })
if ($n.DocumentElement.Name -cne 'labels' -or $cats.Count -ne $CARTELLE.Count -or @($n.DocumentElement.SelectNodes('.//prefix')).Count -eq 0) { Errore 'il qet_labels.xml del pacchetto non contiene le sigle della libreria: pacchetto danneggiato.' }
Write-Host (' Simboli nel pacchetto: ' + $nSimboli)
while (Get-Process -Name 'qelectrotech' -ErrorAction SilentlyContinue) {
    Read-Host ' QElectroTech e'' aperto: chiudilo e premi Invio'
}

# 1) cartelle precedenti: spostate in una copia di sicurezza fuori dalla collezione
New-Item -ItemType Directory -Force -Path $dest | Out-Null
$archivio = Join-Path (Split-Path -Parent $dest) ('LabElettrico_versioni_precedenti\' + (Get-Date -Format 'yyyyMMdd-HHmmss'))
$spostate = @()
foreach ($cart in ($VECCHIE + $CARTELLE)) {
    $vecchia = Join-Path $dest $cart
    if (Test-Path -LiteralPath $vecchia -PathType Container) {
        New-Item -ItemType Directory -Force -Path $archivio | Out-Null
        try { Move-Item -LiteralPath $vecchia -Destination (Join-Path $archivio $cart) }
        catch { Errore ("non riesco a spostare $vecchia (" + $_.Exception.Message + '). Chiudi le finestre di Esplora risorse aperte su quella cartella e riprova. Nessun simbolo nuovo e'' stato copiato.') }
        $spostate += $cart
    }
}
if ($spostate.Count -gt 0) {
    Write-Host (' - cartelle precedenti spostate in ' + $archivio + ': ' + ($spostate -join ', '))
}

# 2) simboli
foreach ($cart in $CARTELLE) {
    $out = robocopy (Join-Path $src $cart) (Join-Path $dest $cart) /E /R:2 /W:2 /NDL /NJH /NJS /NP
    $rc = $LASTEXITCODE
    if ($rc -ge 8) {
        $out | Where-Object { $_ -match 'ERRORE|ERROR' } | ForEach-Object { Write-Host ('   ' + $_.Trim()) }
        Errore ("copia di $cart non riuscita (codice robocopy $rc). Le sigle non sono state modificate; le cartelle precedenti sono in $archivio.")
    }
}
Write-Host (' - ' + $nSimboli + ' simboli copiati in ' + $dest)

# 3) sigle: ogni scrittura passa da un file temporaneo, cosi' il file non resta mai a meta'
$utente = Join-Path $dest 'qet_labels.xml'
function Sostituisci($origine) {
    $tmp = $utente + '.tmp'
    Copy-Item -LiteralPath $origine -Destination $tmp -Force
    Move-Item -LiteralPath $tmp -Destination $utente -Force
}
try {
    if (-not (Test-Path -LiteralPath $utente)) {
        Sostituisci $nuovo
        Write-Host ' - sigle installate (qet_labels.xml nuovo; prima non esisteva, quindi non c''e'' copia di sicurezza)'
    } else {
        $backup = Join-Path $dest ('qet_labels_backup_' + (Get-Date -Format 'yyyyMMdd-HHmmss-fff') + '.xml')
        Copy-Item -LiteralPath $utente -Destination $backup
        $u = New-Object System.Xml.XmlDocument
        $danneggiato = $false
        try { $u.Load($utente) }
        catch [System.Xml.XmlException] { $danneggiato = $true }
        if (-not $danneggiato -and ($u.DocumentElement -eq $null -or $u.DocumentElement.Name -cne 'labels')) { $danneggiato = $true }
        if ($danneggiato) {
            # file vuoto, danneggiato o di formato diverso: si usa quello della libreria
            Sostituisci $nuovo
            Write-Host ' - il tuo qet_labels.xml non era valido: e'' stato sostituito con quello della libreria' -ForegroundColor Yellow
        } else {
            # sigle della libreria sostituite; tolte quelle delle cartelle spostate
            foreach ($cart in ($VECCHIE + $CARTELLE)) {
                foreach ($v in @($u.DocumentElement.SelectNodes("category[@name='$cart']"))) { [void]$u.DocumentElement.RemoveChild($v) }
            }
            foreach ($c in $cats) { [void]$u.DocumentElement.AppendChild($u.ImportNode($c, $true)) }
            $tmpx = $utente + '.nuovo'
            $set = New-Object System.Xml.XmlWriterSettings
            $set.Indent = $true; $set.IndentChars = '  '; $set.Encoding = New-Object System.Text.UTF8Encoding($false)
            $w = [System.Xml.XmlWriter]::Create($tmpx, $set)
            try { $u.Save($w) } finally { $w.Close() }
            Sostituisci $tmpx
            Remove-Item -LiteralPath $tmpx -ErrorAction SilentlyContinue
            Write-Host ' - sigle della libreria aggiornate; le sigle delle altre cartelle sono rimaste come prima'
        }
        Write-Host ('   copia di sicurezza del file precedente: ' + (Split-Path $backup -Leaf))
    }
} catch {
    Errore ('i simboli sono stati copiati, ma le sigle NON sono state aggiornate: ' + $_.Exception.Message + ' Il tuo qet_labels.xml non e'' stato modificato (oppure c''e'' la copia di sicurezza nella stessa cartella). Riprova chiudendo i programmi che usano la cartella di QElectroTech.')
}
# 4) script per QElectroTech (menu Script)
$srcScript = Join-Path $qui 'scripts'
if (Test-Path -LiteralPath $srcScript) {
    $dstScript = Join-Path $env:APPDATA 'QElectroTech\QElectroTech\scripts'
    New-Item -ItemType Directory -Force -Path $dstScript | Out-Null
    $stamp = Get-Date -Format 'yyyyMMdd-HHmmss'
    $salvati = 0
    foreach ($js in Get-ChildItem -LiteralPath $srcScript -Filter '*.js' -File) {
        $dst = Join-Path $dstScript $js.Name
        if (Test-Path -LiteralPath $dst) {
            if ((Get-FileHash -LiteralPath $dst).Hash -ne (Get-FileHash -LiteralPath $js.FullName).Hash) {
                Copy-Item -LiteralPath $dst -Destination ($dst + '.backup_' + $stamp) -Force
                $salvati++
            }
        }
        Copy-Item -LiteralPath $js.FullName -Destination $dst -Force
    }
    Write-Host (' - script copiati in ' + $dstScript)
    if ($salvati -gt 0) { Write-Host ('   ' + $salvati + ' script gia'' presenti e diversi: copia di sicurezza con estensione .backup_' + $stamp) -ForegroundColor Yellow }
}

Write-Host ''
Write-Host ' Fatto. Apri QElectroTech: in Collezioni > Collezione utente trovi le cartelle da' -ForegroundColor Green
Write-Host ' "1 - Schema funzionale" a "6 - Accessori di disegno".' -ForegroundColor Green
Fine 0
