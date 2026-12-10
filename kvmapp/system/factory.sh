#!/bin/sh
set -eu

# Keep the station's SSH session available until the final checks finish.
mkdir -p /etc/kvm
touch /etc/kvm/ssh_stop
rm -f /boot/start_ssh_once
