// src/bridge.js: the only file in the frontend that talks to Rust
import { invoke, Channel } from '@tauri-apps/api/core';

export function systemInfo() {
  return invoke('system_info');
}

export function runScan(profile, onProgress) {
  const channel = new Channel();
  channel.onmessage = onProgress;
  // Rust's on_progress is written onProgress on the JS side.
  return invoke('run_scan', { profile, onProgress: channel });
}

// Example use:
//   console.log(await systemInfo());
//   try {
//     console.log(await runScan('quick', p => console.log(p.step, p.total, p.message)));
//   } catch (err) {
//     console.error(err); // the Err string from Rust
//   }
