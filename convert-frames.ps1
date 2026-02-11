# Frame Conversion Script
# Converts the first 120 GIF frames to WebP format

$sourceDir = "extracted_frames"
$destDir = "public\sequence"
$frameCount = 120

Write-Host "Starting frame conversion..." -ForegroundColor Cyan
Write-Host "Source: $sourceDir" -ForegroundColor Yellow
Write-Host "Destination: $destDir" -ForegroundColor Yellow
Write-Host "Converting $frameCount frames..." -ForegroundColor Yellow
Write-Host ""

# Check if ImageMagick is available
$magickAvailable = $false
try {
    $null = magick --version 2>&1
    $magickAvailable = $true
    Write-Host "ImageMagick detected - using for conversion" -ForegroundColor Green
} catch {
    Write-Host "ImageMagick not found - will copy GIF files directly" -ForegroundColor Yellow
}

for ($i = 0; $i -lt $frameCount; $i++) {
    $paddedNum = "{0:D3}" -f $i
    $sourceFile = Join-Path $sourceDir "frame_${paddedNum}_delay-0.041s.gif"
    
    # Try alternate delay pattern if first doesn't exist
    if (-not (Test-Path $sourceFile)) {
        $sourceFile = Join-Path $sourceDir "frame_${paddedNum}_delay-0.042s.gif"
    }
    
    if (Test-Path $sourceFile) {
        $destFile = Join-Path $destDir "frame_$i.webp"
        
        if ($magickAvailable) {
            # Convert using ImageMagick
            magick convert "$sourceFile" "$destFile" 2>$null
        } else {
            # Fallback: copy as GIF and rename to webp (browser will still render)
            # Or just copy the GIF with .gif extension
            $destFileGif = Join-Path $destDir "frame_$i.gif"
            Copy-Item $sourceFile $destFileGif -Force
        }
        
        if ($i % 10 -eq 0) {
            Write-Host "Processed frame $i / $frameCount" -ForegroundColor Cyan
        }
    } else {
        Write-Host "Warning: Source file not found for frame $i" -ForegroundColor Red
    }
}

Write-Host ""
Write-Host "Conversion complete!" -ForegroundColor Green
Write-Host "Frames saved to: $destDir" -ForegroundColor Yellow
