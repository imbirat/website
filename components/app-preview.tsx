import {
  ArrowUpIcon,
  CpuIcon,
  FilesIcon,
  FolderIcon,
  GaugeIcon,
  GitBranchIcon,
  PanelIcon,
  SearchIcon,
  ShieldCheckIcon,
  SlidersIcon,
  TerminalIcon,
  WindowCloseIcon,
  WindowMaxIcon,
  WindowMinIcon,
} from "@/components/icons";
import { LogoMark } from "@/components/logo";

/**
 * A static, decorative view of the Flux Code window. It is built in HTML and
 * CSS rather than shipped as a screenshot, and is hidden from assistive tech.
 */
export function AppPreview() {
  return (
    <div className="preview-wrap" aria-hidden="true">
      <div className="app-window">
        <div className="app-titlebar">
          <div className="app-titlebar-left">
            <LogoMark className="app-logo" />
            <span className="app-name">Flux Code</span>
            <span className="app-sep">/</span>
            <span className="app-project">pulse-ui</span>
          </div>

          <div className="app-titlebar-meta">
            <GitBranchIcon className="app-meta-icon" />
            <span className="app-branch">main</span>
          </div>

          <div className="app-window-controls">
            <span className="window-control">
              <WindowMinIcon />
            </span>
            <span className="window-control">
              <WindowMaxIcon />
            </span>
            <span className="window-control window-control-close">
              <WindowCloseIcon />
            </span>
          </div>
        </div>

        <div className="app-body">
          <div className="app-rail">
            <span className="rail-item rail-item-active">
              <PanelIcon />
            </span>
            <span className="rail-item">
              <SearchIcon />
            </span>
            <span className="rail-item">
              <FilesIcon />
            </span>
            <span className="rail-item">
              <GitBranchIcon />
            </span>
            <span className="rail-spacer" />
            <span className="rail-item">
              <SlidersIcon />
            </span>
          </div>

          <div className="app-chat">
            <div className="app-thread">
              <div className="app-thread-inner">
                <div className="chat-turn">
                  <span className="turn-label">You</span>
                  <p className="turn-text">
                    Add password auth to the app and start it locally.
                  </p>
                </div>

                <div className="chat-turn">
                  <span className="turn-label turn-label-assistant">
                    <LogoMark className="turn-logo" />
                    Flux Code
                  </span>
                  <p className="turn-text">
                    I&rsquo;ll add a sign-in route, install the auth package and
                    start the dev server.
                  </p>

                  <div className="tool-card">
                    <div className="tool-head">
                      <TerminalIcon className="tool-icon" />
                      <span className="tool-verb">Running</span>
                      <code className="tool-command">npm install</code>
                      <span className="tool-duration">4.2s</span>
                    </div>
                    <div className="tool-output">
                      <p>
                        <span className="out-muted">added</span> 128 packages{" "}
                        <span className="out-muted">in 4.2s</span>
                      </p>
                      <p>
                        <span className="out-add">+</span> created{" "}
                        <span className="out-path">lib/auth.ts</span>
                      </p>
                      <p className="tool-line-extra">
                        <span className="out-add">+</span> created{" "}
                        <span className="out-path">app/sign-in/page.tsx</span>
                      </p>
                    </div>
                  </div>

                  <p className="turn-note">
                    Sign-in is live at{" "}
                    <span className="out-path">localhost:3000</span>. Three
                    changes are waiting for review.
                  </p>
                </div>
              </div>
            </div>

            <div className="app-composer">
              <div className="composer-inner">
                <div className="composer-field">
                  <div className="composer-input-row">
                    <span className="composer-placeholder">
                      Ask Flux Code to change something
                    </span>
                    <span className="composer-caret" />
                  </div>

                  <div className="composer-controls">
                    <div className="composer-chips">
                      <span className="composer-chip">
                        <FolderIcon />
                        pulse-ui
                      </span>
                      <span className="composer-chip">
                        <ShieldCheckIcon />
                        Ask
                      </span>
                      <span className="composer-chip composer-chip-model">
                        <CpuIcon />
                        Claude Sonnet 4.5
                      </span>
                      <span className="composer-chip composer-chip-effort">
                        <GaugeIcon />
                        Medium
                      </span>
                    </div>
                    <span className="composer-send">
                      <ArrowUpIcon />
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="app-statusbar">
          <span className="status-live">
            <span className="signal-dot" />
            Ready
          </span>
          <span>Ask mode</span>
          <span>Local</span>
          <span className="status-spacer" />
          <span className="status-project">pulse-ui</span>
          <span className="status-branch">
            <GitBranchIcon />
            main
          </span>
        </div>
      </div>
    </div>
  );
}
