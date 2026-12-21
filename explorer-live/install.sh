#!/bin/bash
set -e
cd ~
if [ ! -d ebtc-explorer ]; then
  curl -L -o ebtc-explorer.tar.gz https://raw.githubusercontent.com/evcninc/eternal-bitcoin/main/explorer-live/eternal-bitcoin-explorer.tar.gz
  mkdir -p ebtc-explorer && tar xzf ebtc-explorer.tar.gz -C ebtc-explorer
fi
DATADIR=$(dirname "$(find ~ -name .cookie 2>/dev/null | head -1)")
echo "Node datadir: $DATADIR"
sudo tee /etc/systemd/system/eternalbitcoin-explorer.service >/dev/null <<EOF
[Unit]
Description=Eternal Bitcoin Live Explorer
After=network.target eternalbitcoin.service
[Service]
User=ubuntu
WorkingDirectory=/home/ubuntu/ebtc-explorer
ExecStart=/usr/bin/python3 /home/ubuntu/ebtc-explorer/server.py --host 0.0.0.0 --port 8080 --rpc-port 19332 --datadir $DATADIR
Restart=always
[Install]
WantedBy=multi-user.target
EOF
sudo systemctl daemon-reload
sudo systemctl enable eternalbitcoin-explorer
sudo systemctl restart eternalbitcoin-explorer
sleep 2
curl -s http://127.0.0.1:8080/api/stats || true
echo
echo "Explorer live: http://$(curl -s ifconfig.me):8080/"
