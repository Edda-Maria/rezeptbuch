import { gsap } from "gsap";

export function showNotification(message, container) {
  if (!container) return;

  const notification = document.createElement("div");

  notification.classList.add("notification");
  notification.setAttribute("role", "status");
  notification.setAttribute("aria-live", "polite");

  notification.innerHTML = `
  <span class="notification-icon" aria-hidden="true"></span>
  <p class="notification-message"></p>
  `;
  notification.querySelector(".notification-message").textContent = message;

  container.append(notification);

  const icon = notification.querySelector(".notification-icon");
  const text = notification.querySelector(".notification-message");

  const timeline = gsap.timeline({
    onComplete: () => notification.remove(),
  });

  timeline
    .from(icon, {
      opacity: 0,
      rotation: -30,
      scale: 0.8,
      duration: 1,
      ease: "power2.out",
    })
    .from(
      text,
      {
        opacity: 0,
        duration: 0.8,
      },
      "-=0.2",
    )
    .to(
      {},
      {
        duration: 2.7,
      },
    )
    .to(notification, {
      opacity: 0,
      duration: 0.8,
    });
}
