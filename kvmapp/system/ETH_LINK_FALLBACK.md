# Ethernet link fallback (`S29ethlink`)

NanoKVM `eth0` is a **10/100 Mbps** PHY. Some switches and routers fail to establish a link with autonegotiation ([issue #7](https://github.com/sipeed/NanoKVM/issues/7), [#21](https://github.com/sipeed/NanoKVM/issues/21), [#217](https://github.com/sipeed/NanoKVM/issues/217), [#223](https://github.com/sipeed/NanoKVM/issues/223)).

`S29ethlink` runs **before** `S30eth` during boot:

1. Wait up to 8 seconds for a valid link (carrier up, speed 10 or 100 Mbps) with default autoneg.
2. If that fails, try fixed modes: **100M full**, **10M full**, **10M half**.
3. Re-enable autoneg if all attempts fail.

## Boot partition flags (FAT `/boot`)

| File | Effect |
|------|--------|
| `eth.link-fallback.off` | Disable this script |
| `eth.link-force` | Always force 100M full duplex, autoneg off |

## Install on device

Copy from this tree to the running system (same as other `kvmapp/system/init.d` scripts):

```sh
cp /kvmapp/system/init.d/S29ethlink /etc/init.d/S29ethlink
chmod 755 /etc/init.d/S29ethlink
/etc/init.d/S29ethlink start
```

After a firmware or app update, verify the script is still present under `/etc/init.d/`.