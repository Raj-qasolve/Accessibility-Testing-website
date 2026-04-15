const themeToggle = document.getElementById("themeToggle");
const problemToggle = document.getElementById("problemToggle");
const problemArea = document.getElementById("problem-area");
const announceBtn = document.getElementById("announceBtn");
const announceRegion = document.getElementById("announceRegion");
const saveBtn = document.getElementById("saveBtn");
const saveStatus = document.getElementById("saveStatus");
const sampleForm = document.getElementById("sampleForm");
const formErrors = document.getElementById("formErrors");
const trapBtn = document.getElementById("trapBtn");
const ENABLE_PREPARED_FIXES = false;

function applyPreparedAccessibilityFixes() {
  const failImage = document.getElementById("fail-image-alt");
  if (failImage) {
    failImage.setAttribute("alt", "Sample placeholder image used for WCAG testing");
  }

  const failInput = document.getElementById("fail-input-label");
  if (failInput) {
    const label = document.createElement("label");
    label.setAttribute("for", "fail-input-label");
    label.textContent = "Automation zone test input";
    failInput.parentElement?.insertBefore(label, failInput);
  }

  const failButton = document.getElementById("fail-button-name");
  if (failButton) {
    failButton.setAttribute("aria-label", "Open sample action");
  }

  const failFrame = document.getElementById("fail-iframe-title");
  if (failFrame) {
    failFrame.setAttribute("title", "Example external content");
  }

  const hiddenWrapper = document.getElementById("fail-hidden-focus-wrapper");
  if (hiddenWrapper) {
    hiddenWrapper.removeAttribute("aria-hidden");
  }

  const duplicates = document.querySelectorAll("#duplicate-field");
  if (duplicates.length > 1) {
    duplicates[0].id = "duplicate-field-1";
    duplicates[1].id = "duplicate-field-2";
  }
}

if (ENABLE_PREPARED_FIXES) {
  applyPreparedAccessibilityFixes();
}

themeToggle.addEventListener("click", () => {
  const enabled = document.body.classList.toggle("hc-theme");
  themeToggle.setAttribute("aria-pressed", String(enabled));
});

problemToggle.addEventListener("click", () => {
  const expanded = problemToggle.getAttribute("aria-expanded") === "true";
  const nextState = !expanded;
  problemToggle.setAttribute("aria-expanded", String(nextState));
  problemToggle.textContent = nextState ? "Hide Intentional Issues" : "Show Intentional Issues";
  problemArea.hidden = !nextState;
});

announceBtn.addEventListener("click", () => {
  announceRegion.textContent = "Action activated. This message is announced to assistive technology.";
});

saveBtn.addEventListener("click", () => {
  saveStatus.textContent = "Saving...";
  window.setTimeout(() => {
    saveStatus.textContent = "Save complete.";
  }, 600);
});

const tabs = Array.from(document.querySelectorAll('[role="tab"]'));
const panels = Array.from(document.querySelectorAll('[role="tabpanel"]'));

function activateTab(nextTab) {
  tabs.forEach((tab) => {
    const selected = tab === nextTab;
    tab.setAttribute("aria-selected", String(selected));
    tab.tabIndex = selected ? 0 : -1;
  });

  panels.forEach((panel) => {
    panel.hidden = panel.id !== nextTab.getAttribute("aria-controls");
  });

  nextTab.focus();
}

tabs.forEach((tab, index) => {
  tab.addEventListener("click", () => activateTab(tab));

  tab.addEventListener("keydown", (event) => {
    let nextIndex = index;
    if (event.key === "ArrowRight") nextIndex = (index + 1) % tabs.length;
    if (event.key === "ArrowLeft") nextIndex = (index - 1 + tabs.length) % tabs.length;
    if (event.key === "Home") nextIndex = 0;
    if (event.key === "End") nextIndex = tabs.length - 1;
    if (nextIndex !== index) {
      event.preventDefault();
      activateTab(tabs[nextIndex]);
    }
  });
});

sampleForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const errors = [];
  const nameField = document.getElementById("fullName");
  const emailField = document.getElementById("email");
  const selectedMethod = sampleForm.querySelector('input[name="contactMethod"]:checked');

  if (!nameField.value.trim()) errors.push("Full Name is required.");
  if (!emailField.value.trim()) {
    errors.push("Email is required.");
  } else if (!emailField.checkValidity()) {
    errors.push("Email format is invalid.");
  }
  if (!selectedMethod) errors.push("Preferred Contact Method is required.");

  if (errors.length > 0) {
    formErrors.innerHTML = "<p>Please fix the following:</p><ul><li>" + errors.join("</li><li>") + "</li></ul>";
    formErrors.focus?.();
    return;
  }

  formErrors.textContent = "Form submitted successfully.";
});

if (trapBtn) {
  trapBtn.addEventListener("click", () => {
    const trapBox = trapBtn.closest(".trap-box");
    if (trapBox) {
      trapBox.addEventListener("keydown", (event) => {
        if (event.key === "Tab") {
          event.preventDefault();
          trapBtn.focus();
        }
      }, { once: true });
      trapBtn.focus();
    }
  });
}
