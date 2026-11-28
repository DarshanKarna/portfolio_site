/* "Write to me" posts to Web3Forms, which forwards the letter to Darshan's
   inbox. The access key is public by design: it can only send to the address
   it was created for, so it is safe in a VITE_ environment variable. */

import { t, onLangChange } from "./lang.js";

const ENDPOINT = "https://api.web3forms.com/submit";
const ACCESS_KEY = import.meta.env.VITE_WEB3FORMS_KEY || "";
const EMAIL = "darshankarna30@gmail.com";
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const rules = {
  name: (v) => (v.trim().length < 2 ? t("errName") : ""),
  email: (v) =>
    !v.trim()
      ? t("errEmailEmpty")
      : !EMAIL_RE.test(v.trim())
        ? t("errEmailBad")
        : "",
  message: (v) => (v.trim().length < 10 ? t("errMessage") : ""),
};

export function initContactForm() {
  const form = document.getElementById("contact-form");
  if (!form) return;
  const btn = form.querySelector(".btn--send");
  const label = btn.querySelector(".btn__label");
  const status = form.querySelector(".status");
  let sending = false;

  const validateField = (input) => {
    const msg = rules[input.name](input.value);
    const group = input.closest(".field-group");
    group.classList.toggle("is-invalid", Boolean(msg));
    input.setAttribute("aria-invalid", msg ? "true" : "false");
    group.querySelector(".err").textContent = msg;
    return !msg;
  };

  Object.keys(rules).forEach((name) => {
    const input = form.elements[name];
    input.addEventListener("blur", () => {
      if (input.value) validateField(input);
    });
    input.addEventListener("input", () => {
      if (input.closest(".field-group").classList.contains("is-invalid")) validateField(input);
    });
  });

  form.addEventListener("input", () => {
    if (form.classList.contains("is-sent")) {
      form.classList.remove("is-sent");
      swap(btn, label, t("send"));
      status.textContent = "";
    }
  });

  const showError = (text) => {
    status.classList.add("is-error");
    status.textContent = text + t("alsoBefore");
    const a = document.createElement("a");
    a.href = `mailto:${EMAIL}`;
    a.textContent = EMAIL;
    status.append(a, t("alsoAfter"));
  };

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (sending) return;
    status.textContent = "";
    status.classList.remove("is-error");

    const fields = Object.keys(rules).map((n) => form.elements[n]);
    const results = fields.map(validateField);
    const firstBad = results.indexOf(false);
    if (firstBad !== -1) {
      fields[firstBad].focus();
      return;
    }
    if (form.elements.botcheck.checked) return;

    if (!ACCESS_KEY) {
      showError(t("notConnected"));
      return;
    }

    sending = true;
    btn.setAttribute("aria-disabled", "true");
    swap(btn, label, t("sending"));

    const name = form.elements.name.value.trim();
    const payload = {
      access_key: ACCESS_KEY,
      subject: form.elements.subject.value.trim() || `Portfolio letter from ${name}`,
      from_name: "Darshan Karna portfolio",
      name,
      email: form.elements.email.value.trim(),
      message: form.elements.message.value.trim(),
      botcheck: false,
    };

    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 15000);
    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(payload),
        signal: ctrl.signal,
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || !json.success) throw new Error(json.message || "send failed");

      form.reset();
      form.classList.add("is-sent");
      swap(btn, label, t("sent"));
      status.textContent = t("thanks");
    } catch (err) {
      swap(btn, label, t("send"));
      showError(
        err.name === "AbortError"
          ? t("timeout")
          : t("failed")
      );
    } finally {
      clearTimeout(timer);
      sending = false;
      btn.removeAttribute("aria-disabled");
    }
  });

  // switching language: re-word whatever the form is showing right now
  onLangChange(() => {
    if (!sending) label.textContent = t(form.classList.contains("is-sent") ? "sent" : "send");
    form.querySelectorAll(".field-group.is-invalid").forEach((g) => {
      const input = g.querySelector("input, textarea");
      if (input && rules[input.name]) validateField(input);
    });
    if (!sending) {
      status.textContent = form.classList.contains("is-sent") ? t("thanks") : "";
      status.classList.remove("is-error");
    }
  });

  // copy-to-clipboard for the email address
  document.querySelectorAll("[data-copy]").forEach((b) => {
    const l = b.querySelector(".copy__label");
    b.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(b.dataset.copy);
        swap(b, l, t("copied"));
        setTimeout(() => swap(b, l, t("copy")), 1600);
      } catch {
        swap(b, l, t("pressCopy"));
      }
    });
  });
}

/* blur-crossfade a label so the swap reads as one change, not two */
function swap(host, labelEl, text) {
  host.classList.add("is-swapping");
  setTimeout(() => {
    labelEl.textContent = text;
    host.classList.remove("is-swapping");
  }, 110);
}
