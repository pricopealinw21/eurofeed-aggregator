@echo off
cd /d c:\Users\Asus\ase-workshop\news-aggregator

echo Pornesc EuroFeed...
docker compose up -d

echo Astept backend-ul sa fie gata...
timeout /t 15 /nobreak > nul

echo Deschid browser-ul...
start http://localhost:5174

echo EuroFeed pornit! Acceseaza http://localhost:5174
