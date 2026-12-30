const v = location.hash.slice(1);
if (v.includes("dark")) document.documentElement.classList.add("dark");
if (v.includes("mobile")) document.body.classList.add("m");
