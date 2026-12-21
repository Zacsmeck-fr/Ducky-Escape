// src-tauri/src/lib.rs
use serde::Serialize;
use tauri::ipc::Channel;

#[derive(Serialize)]
pub struct SystemInfo {
    os: &'static str,
    arch: &'static str,
}

#[derive(Clone, Serialize)]
pub struct Progress {
    step: usize,
    total: usize,
    message: String,
}

// Request and response: JS asks, Rust answers once.
#[tauri::command]
fn system_info() -> SystemInfo {
    SystemInfo {
        os: std::env::consts::OS,
        arch: std::env::consts::ARCH,
    }
}

// Streaming: Rust sends many updates, then a final result or an error.
// The checks are placeholders; put your real scan logic here.
#[tauri::command]
async fn run_scan(profile: String, on_progress: Channel<Progress>) -> Result<String, String> {
    if profile != "quick" && profile != "full" {
        return Err(format!("unknown profile: {profile}"));
    }
    let checks = ["processes", "startup entries", "network ports"];
    for (i, name) in checks.iter().enumerate() {
        on_progress
            .send(Progress {
                step: i + 1,
                total: checks.len(),
                message: format!("checking {name}"),
            })
            .map_err(|e| e.to_string())?;
    }
    Ok(format!("{profile} scan finished"))
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .invoke_handler(tauri::generate_handler![system_info, run_scan])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
