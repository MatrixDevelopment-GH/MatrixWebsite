while true
do
PORT=4333 /home/lucaspetrino/Documents/node-v16.10.0-linux-x64/bin/node server/dist/Index.js
echo 'Process has been stopped, restarting in 5 seconds...'
sleep 5
done
echo 'Ended'
