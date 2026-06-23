[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12
mkdir -Force images | Out-Null

$imgs = @{
    "images/hero.jpg" = "https://upload.wikimedia.org/wikipedia/commons/4/45/A_small_cup_of_coffee.JPG"
    "images/incup.jpg" = "https://upload.wikimedia.org/wikipedia/commons/f/f7/Paper_cup_of_coffee_with_coffee_beans.jpg"
    "images/stand.jpg" = "https://upload.wikimedia.org/wikipedia/commons/4/4a/Vending_machine_in_Japan.jpg"
    "images/kalt.jpg" = "https://upload.wikimedia.org/wikipedia/commons/e/eb/Coca-Cola_bottles.jpg"
    "images/snack.jpg" = "https://upload.wikimedia.org/wikipedia/commons/8/86/Snack_vending_machine.jpg"
    "images/wasser.jpg" = "https://upload.wikimedia.org/wikipedia/commons/2/23/Water_cooler.jpg"
    "images/about.jpg" = "https://upload.wikimedia.org/wikipedia/commons/3/3a/Business_meeting.jpg"
}

foreach ($path in $imgs.Keys) {
    Write-Host "Downloading $path..."
    try {
        Invoke-WebRequest -Uri $imgs[$path] -OutFile $path -UseBasicParsing
    } catch {
        Write-Host "Failed to download $path"
    }
}
Write-Host "Done!"
