(() => {
  const config = window.POST_ENGAGEMENT_CONFIG || {};
  const supabaseUrl = (config.supabaseUrl || "").replace(/\/+$/, "");
  const anonKey = config.anonKey || "";
  const isConfigured = Boolean(supabaseUrl && anonKey);
  const voterStorageKey = "tumbin_post_rating_voter_id";

  function getVoterId() {
    let voterId = localStorage.getItem(voterStorageKey);
    if (voterId) return voterId;

    if (!window.crypto || !window.crypto.getRandomValues) {
      throw new Error("This browser cannot create a secure rating ID.");
    }

    const bytes = new Uint8Array(16);
    window.crypto.getRandomValues(bytes);
    bytes[6] = (bytes[6] & 0x0f) | 0x40;
    bytes[8] = (bytes[8] & 0x3f) | 0x80;
    const hex = Array.from(bytes, byte => byte.toString(16).padStart(2, "0"));
    voterId = `${hex.slice(0, 4).join("")}-${hex.slice(4, 6).join("")}-${hex.slice(6, 8).join("")}-${hex.slice(8, 10).join("")}-${hex.slice(10).join("")}`;
    localStorage.setItem(voterStorageKey, voterId);
    return voterId;
  }

  async function callRpc(functionName, parameters) {
    const response = await fetch(`${supabaseUrl}/rest/v1/rpc/${functionName}`, {
      method: "POST",
      headers: {
        apikey: anonKey,
        Authorization: `Bearer ${anonKey}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify(parameters)
    });

    const responseText = await response.text();
    if (!response.ok) {
      throw new Error(`Supabase ${functionName} failed (${response.status}): ${responseText}`);
    }
    return responseText ? JSON.parse(responseText) : null;
  }

  function setStatus(widget, message, isError = false) {
    const status = widget.querySelector("[data-engagement-status]");
    if (!status) return;
    status.textContent = message;
    status.classList.toggle("text-red-700", isError);
    status.classList.toggle("text-stone-500", !isError);
  }

  function displayStats(widget, stats) {
    const viewCount = Number(stats.view_count) || 0;
    const average = Number(stats.average_rating) || 0;
    const ratingCount = Number(stats.rating_count) || 0;
    const voterRating = Number(stats.voter_rating) || 0;

    widget.querySelector("[data-view-count]").textContent = viewCount.toLocaleString();
    widget.querySelector("[data-rating-summary]").textContent = ratingCount
      ? `${average.toFixed(2)} / 5 · ${ratingCount} ${ratingCount === 1 ? "rating" : "ratings"}`
      : "No ratings yet";

    const averageStars = widget.querySelector("[data-rating-stars]");
    averageStars.textContent = "★".repeat(Math.round(average)) + "☆".repeat(5 - Math.round(average));
    averageStars.setAttribute("aria-label", ratingCount ? `Average rating ${average.toFixed(2)} out of 5` : "No ratings yet");

    widget.querySelectorAll("[data-rating-button]").forEach(button => {
      const selected = Number(button.dataset.ratingButton) === voterRating;
      button.setAttribute("aria-pressed", String(selected));
      button.classList.toggle("text-amber-500", selected);
      button.classList.toggle("text-stone-300", !selected);
    });
  }

  async function loadStats(widget, voterId) {
    const response = await callRpc("get_post_engagement", {
      p_post_id: widget.dataset.postEngagement,
      p_voter_id: voterId
    });
    const stats = Array.isArray(response) ? response[0] : response;
    if (!stats) throw new Error("Supabase returned no post statistics.");
    displayStats(widget, stats);
  }

  async function submitRating(widget, voterId, rating) {
    const buttons = Array.from(widget.querySelectorAll("[data-rating-button]"));
    buttons.forEach(button => { button.disabled = true; });
    setStatus(widget, "Saving your rating…");

    try {
      await callRpc("submit_post_rating", {
        p_post_id: widget.dataset.postEngagement,
        p_voter_id: voterId,
        p_rating: rating
      });
      await loadStats(widget, voterId);
      setStatus(widget, `Your rating: ${rating} out of 5.`);
    } catch (error) {
      console.error(error);
      setStatus(widget, "Could not save your rating. Please try again.", true);
    } finally {
      buttons.forEach(button => { button.disabled = false; });
    }
  }

  async function recordView(article, voterId) {
    const widget = article.querySelector("[data-post-engagement]");
    if (!widget) return;

    try {
      const count = await callRpc("record_post_view", { p_post_id: article.dataset.postId });
      widget.querySelector("[data-view-count]").textContent = Number(count).toLocaleString();
    } catch (error) {
      console.error(error);
      setStatus(widget, "View count is temporarily unavailable.", true);
    }
  }

  async function initialize(container) {
    const widgets = Array.from(container.querySelectorAll("[data-post-engagement]"));
    if (!widgets.length) return;
    if (!isConfigured) {
      widgets.forEach(widget => { widget.hidden = true; });
      return;
    }

    let voterId;
    try {
      voterId = getVoterId();
    } catch (error) {
      console.error(error);
      widgets.forEach(widget => { widget.hidden = false; setStatus(widget, "Ratings are unavailable in this browser.", true); });
      return;
    }

    widgets.forEach(widget => {
      widget.hidden = false;
      widget.querySelectorAll("[data-rating-button]").forEach(button => {
        button.addEventListener("click", () => submitRating(widget, voterId, Number(button.dataset.ratingButton)));
      });
    });

    await Promise.all(widgets.map(async widget => {
      try {
        await loadStats(widget, voterId);
      } catch (error) {
        console.error(error);
        setStatus(widget, "Views and ratings are temporarily unavailable.", true);
      }
    }));

    const articles = Array.from(container.querySelectorAll("[data-post-id]"));
    const markViewed = article => {
      if (article.dataset.viewRecorded) return;
      article.dataset.viewRecorded = "true";
      recordView(article, voterId);
    };

    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            markViewed(entry.target);
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.01 });
      articles.forEach(article => observer.observe(article));
    } else {
      articles.forEach(markViewed);
    }
  }

  window.initializePostEngagement = function (container) {
    initialize(container).catch(error => {
      console.error(error);
      container.querySelectorAll("[data-post-engagement]").forEach(widget => {
        widget.hidden = false;
        setStatus(widget, "Views and ratings are temporarily unavailable.", true);
      });
    });
  };
})();
