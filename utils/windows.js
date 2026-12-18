export function filterVisibleWindows(windows) {
    return windows.filter(window => !window.is_skip_taskbar());
}

export function getVisibleAppWindows(app) {
    return filterVisibleWindows(app.get_windows());
}

function previewWorkspaceIndex(window) {
    if (window.is_on_all_workspaces())
        return Infinity;
    return window.get_workspace()?.index() ?? Infinity;
}

export function comparePreviewWindows(left, right) {
    const leftIndex = previewWorkspaceIndex(left);
    const rightIndex = previewWorkspaceIndex(right);
    if (leftIndex !== rightIndex)
        return leftIndex - rightIndex;
    return left.get_stable_sequence() - right.get_stable_sequence();
}
