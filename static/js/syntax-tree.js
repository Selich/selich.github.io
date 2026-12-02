// Linguistic syntax-tree animation using D3.js
document.addEventListener('DOMContentLoaded', function() {
  const containerEl = document.getElementById('syntax-tree-container');
  if (!containerEl || typeof d3 === 'undefined') {
    return;
  }

  const trees = [
    {
      name: "S",
      language: "English",
      text: "Hello, I am Nikola",
      children: [
        { name: "Intj", children: [{ name: "Hello" }] },
        { name: "NP", children: [{ name: "Pro", children: [{ name: "I" }] }] },
        {
          name: "VP",
          children: [
            { name: "V", children: [{ name: "am" }] },
            { name: "NP", children: [{ name: "N", children: [{ name: "Nikola" }] }] }
          ]
        }
      ]
    },
    {
      name: "S",
      language: "Serbian",
      text: "Zdravo, ja sam Nikola",
      children: [
        { name: "Intj", children: [{ name: "Zdravo" }] },
        { name: "NP", children: [{ name: "Pro", children: [{ name: "ja" }] }] },
        {
          name: "VP",
          children: [
            { name: "V", children: [{ name: "sam" }] },
            { name: "NP", children: [{ name: "N", children: [{ name: "Nikola" }] }] }
          ]
        }
      ]
    },
    {
      name: "S",
      language: "German",
      text: "Hallo, ich bin Nikola",
      children: [
        { name: "Intj", children: [{ name: "Hallo" }] },
        { name: "NP", children: [{ name: "Pro", children: [{ name: "ich" }] }] },
        {
          name: "VP",
          children: [
            { name: "V", children: [{ name: "bin" }] },
            { name: "NP", children: [{ name: "N", children: [{ name: "Nikola" }] }] }
          ]
        }
      ]
    },
    {
      name: "S",
      language: "Chinese",
      text: "你好，我叫Nikola",
      children: [
        { name: "Intj", children: [{ name: "你好" }] },
        { name: "NP", children: [{ name: "Pro", children: [{ name: "我" }] }] },
        {
          name: "VP",
          children: [
            { name: "V", children: [{ name: "叫" }] },
            { name: "NP", children: [{ name: "N", children: [{ name: "Nikola" }] }] }
          ]
        }
      ]
    },
    {
      name: "S",
      language: "Russian",
      text: "Привет, я Никола",
      children: [
        { name: "Intj", children: [{ name: "Привет" }] },
        { name: "NP", children: [{ name: "Pro", children: [{ name: "я" }] }] },
        { name: "NP", children: [{ name: "N", children: [{ name: "Никола" }] }] }
      ]
    }
  ];

  const reducedMotionQuery = window.matchMedia
    ? window.matchMedia('(prefers-reduced-motion: reduce)')
    : { matches: false };

  function getLayoutConfig() {
    const measuredWidth = containerEl.getBoundingClientRect().width || window.innerWidth;
    const isCompact = measuredWidth < 600;

    if (isCompact) {
      return {
        mode: 'compact',
        viewW: 480,
        viewH: 232,
        padX: 10,
        topY: 18,
        rowStep: 40,
        wordY: 198,
        nodeFontSize: 13,
        nodePadX: 7,
        nodePadY: 4,
        wordFontSize: 22,
        wordPadX: 9,
        wordPadY: 6,
        wordGap: 10
      };
    }

    return {
      mode: 'desktop',
      viewW: 760,
      viewH: 248,
      padX: 16,
      topY: 20,
      rowStep: 44,
      wordY: 214,
      nodeFontSize: 13,
      nodePadX: 8,
      nodePadY: 4,
      wordFontSize: 26,
      wordPadX: 12,
      wordPadY: 7,
      wordGap: 14
    };
  }

  function getPartOfSpeechClass(d) {
    const label = d.children ? d.data.name : (d.parent ? d.parent.data.name : '');
    if (label === 'N') return 'pos-N';
    if (label === 'V') return 'pos-V';
    if (label === 'ADV' || label === 'Adv') return 'pos-ADV';
    if (label === 'Pro' || label === 'PRO') return 'pos-PRO';
    if (label === 'NP') return 'pos-NP';
    if (label === 'VP') return 'pos-VP';
    if (label === 'Intj' || label === 'INTJ') return 'pos-Intj';
    if (label === 'S') return 'pos-S';
    return '';
  }

  // Opaque pastel fills so connector lines and backgrounds stay crisp
  function getBackgroundColor(d) {
    const isLeaf = !d.children;
    const label = isLeaf ? (d.parent ? d.parent.data.name : '') : d.data.name;

    if (label === 'N' || label === 'NP') return isLeaf ? "#FFEDD2" : "#FFE0B2";
    if (label === 'V') return isLeaf ? "#DCEEFF" : "#BBDEFB";
    if (label === 'VP') return isLeaf ? "#DEF2DF" : "#C8E6C9";
    if (label === 'ADV' || label === 'Adv') return isLeaf ? "#FFE2E5" : "#FFCDD2";
    if (label === 'Pro' || label === 'PRO') return isLeaf ? "#FFFBE0" : "#FFF9C4";
    if (label === 'Intj' || label === 'INTJ') return isLeaf ? "#FFE0F0" : "#FFCCE6";
    if (label === 'S') return "#B2EBF2";
    return "transparent";
  }

  function generateWiktionaryUrl(word) {
    const cleanWord = word.replace(/[,\.]/g, '');
    return `https://en.wiktionary.org/wiki/${encodeURIComponent(cleanWord.toLowerCase())}`;
  }

  function generateWikipediaUrl(label) {
    const labelMap = {
      S: "Sentence_(linguistics)",
      NP: "Noun_phrase",
      VP: "Verb_phrase",
      V: "Verb",
      N: "Noun",
      Pro: "Pronoun",
      Intj: "Interjection",
      Punc: "Punctuation"
    };
    return `https://en.wikipedia.org/wiki/${labelMap[label] || label}`;
  }

  function openExternal(url) {
    window.open(url, '_blank', 'noopener,noreferrer');
  }

  const container = d3.select("#syntax-tree-container");
  const svgRoot = container
    .append("svg")
    .attr("role", "img")
    .attr("aria-label", "Interactive linguistic syntax tree greeting")
    .attr("preserveAspectRatio", "xMidYMid meet");

  const scene = svgRoot.append("g").attr("class", "syntax-tree-scene");

  let currentTreeIndex = 0;
  let currentMode = null;
  let cycleTimer = null;
  let resizeTimer = null;
  let renderToken = 0;

  function clearTimersAndTransitions() {
    renderToken += 1;
    if (cycleTimer) {
      clearTimeout(cycleTimer);
      cycleTimer = null;
    }
    scene.selectAll("*").interrupt();
  }

  function isContainerVisible() {
    const style = window.getComputedStyle(containerEl);
    const wrapper = containerEl.closest('.syntax-tree-wrapper');
    const wrapperStyle = wrapper ? window.getComputedStyle(wrapper) : null;
    if (style.display === 'none' || (wrapperStyle && wrapperStyle.display === 'none')) {
      return false;
    }
    return containerEl.getBoundingClientRect().width > 0;
  }

  function scheduleNextCycle(token) {
    if (reducedMotionQuery.matches) {
      return;
    }
    cycleTimer = setTimeout(() => {
      if (token !== renderToken || document.hidden || !isContainerVisible()) {
        return;
      }
      cycleTree(token);
    }, 14000);
  }

  function renderTree(data) {
    clearTimersAndTransitions();
    const token = renderToken;

    if (!isContainerVisible()) {
      return;
    }

    const cfg = getLayoutConfig();
    currentMode = cfg.mode;

    containerEl.style.aspectRatio = `${cfg.viewW} / ${cfg.viewH}`;
    svgRoot
      .attr("viewBox", `0 0 ${cfg.viewW} ${cfg.viewH}`)
      .attr("aria-label", `Linguistic syntax tree: ${data.text} (${data.language})`);

    scene.selectAll("*").remove();

    const root = d3.hierarchy(data);
    const treeLayout = d3.tree()
      .size([cfg.viewW - cfg.padX * 2, 100])
      .separation(() => 1);
    treeLayout(root);

    // Assign deterministic coordinates that never squish across viewports
    root.each(d => {
      d.x = d.x + cfg.padX;
      d.y = d.children ? (cfg.topY + d.depth * cfg.rowStep) : cfg.wordY;
    });

    const internalNodes = root.descendants().filter(d => d.children);
    const leafNodes = root.descendants().filter(d => !d.children);

    const linksGroup = scene.append("g").attr("class", "links-group");
    const nodesGroup = scene.append("g").attr("class", "nodes-group");
    const wordsGroup = scene.append("g").attr("class", "words-group");

    // 1. Internal grammar nodes only (never duplicate leaf words)
    const nodeGroups = nodesGroup.selectAll(".node")
      .data(internalNodes)
      .enter()
      .append("g")
      .attr("class", d => `node ${getPartOfSpeechClass(d)}`)
      .attr("transform", d => `translate(${d.x},${d.y})`)
      .style("opacity", reducedMotionQuery.matches ? 1 : 0)
      .on("click", function(event, d) {
        openExternal(generateWikipediaUrl(d.data.name));
      });

    nodeGroups.append("rect")
      .attr("class", "text-bg")
      .attr("rx", 4)
      .attr("ry", 4)
      .attr("fill", d => getBackgroundColor(d));

    const nodeTexts = nodeGroups.append("text")
      .attr("dy", "0.35em")
      .attr("text-anchor", "middle")
      .style("font-size", `${cfg.nodeFontSize}px`)
      .text(d => d.data.name);

    nodeTexts.each(function(d) {
      const bbox = this.getBBox();
      const boxW = bbox.width + cfg.nodePadX * 2;
      const boxH = bbox.height + cfg.nodePadY * 2;
      d._boxW = boxW;
      d._boxH = boxH;
      d._topOffset = bbox.y - cfg.nodePadY;
      d._bottomOffset = bbox.y + bbox.height + cfg.nodePadY;

      if (getBackgroundColor(d) !== "transparent") {
        d3.select(this.parentNode).select("rect.text-bg")
          .attr("x", bbox.x - cfg.nodePadX)
          .attr("y", bbox.y - cfg.nodePadY)
          .attr("width", boxW)
          .attr("height", boxH);
      }
    });

    // 2. Leaf word nodes (single owner of all words at the bottom)
    const tempWords = wordsGroup.selectAll(".temp-word")
      .data(leafNodes)
      .enter()
      .append("g")
      .attr("class", d => `temp-word ${getPartOfSpeechClass(d)}`)
      .on("click", function(event, d) {
        openExternal(generateWiktionaryUrl(d.data.name));
      });

    tempWords.append("rect")
      .attr("class", "text-bg")
      .attr("rx", 5)
      .attr("ry", 5)
      .attr("fill", d => getBackgroundColor(d))
      .style("opacity", reducedMotionQuery.matches ? 1 : 0);

    const tempTexts = tempWords.append("text")
      .attr("dy", "0.35em")
      .attr("text-anchor", "middle")
      .style("font-size", `${cfg.wordFontSize}px`)
      .text(d => d.data.name);

    tempTexts.each(function(d) {
      const bbox = this.getBBox();
      const boxW = bbox.width + cfg.wordPadX * 2;
      const boxH = bbox.height + cfg.wordPadY * 2;
      d._boxW = boxW;
      d._boxH = boxH;
      d._topOffset = bbox.y - cfg.wordPadY;
      d._bottomOffset = bbox.y + bbox.height + cfg.wordPadY;

      // Clamp target x so wide edge words never clip outside the viewBox
      const minX = boxW / 2 + 6;
      const maxX = cfg.viewW - boxW / 2 - 6;
      if (d.x < minX) d.x = minX;
      if (d.x > maxX) d.x = maxX;

      if (getBackgroundColor(d) !== "transparent") {
        d3.select(this.parentNode).select("rect.text-bg")
          .attr("x", bbox.x - cfg.wordPadX)
          .attr("y", bbox.y - cfg.wordPadY)
          .attr("width", boxW)
          .attr("height", boxH);
      }
    });

    // Compute initial centered sentence positions using measured word widths
    const totalWordWidth = leafNodes.reduce((sum, d) => sum + (d._boxW || 40), 0)
      + cfg.wordGap * Math.max(0, leafNodes.length - 1);
    let cursorX = (cfg.viewW - totalWordWidth) / 2;
    leafNodes.forEach(d => {
      const w = d._boxW || 40;
      d._startX = cursorX + w / 2;
      cursorX += w + cfg.wordGap;
    });

    tempWords.attr("transform", d =>
      `translate(${reducedMotionQuery.matches ? d.x : d._startX},${d.y})`
    );

    // 3. Links terminating cleanly at pill edges (never bleeding behind text)
    const links = linksGroup.selectAll(".link")
      .data(root.links())
      .enter()
      .append("path")
      .attr("class", "link")
      .attr("d", d => {
        const sourceX = d.source.x;
        const sourceY = d.source.y + (d.source._bottomOffset ?? (d.source._boxH || 24) / 2);
        const targetX = d.target.x;
        const targetY = d.target.y + (d.target._topOffset ?? -(d.target._boxH || 24) / 2);
        const midY = (sourceY + targetY) / 2;
        return `M${sourceX},${sourceY} C${sourceX},${midY} ${targetX},${midY} ${targetX},${targetY}`;
      })
      .style("opacity", reducedMotionQuery.matches ? 1 : 0);

    if (reducedMotionQuery.matches) {
      return;
    }

    // Group internal nodes by depth for bottom-up reveal
    const nodesByDepth = {};
    nodeGroups.each(function(d) {
      if (!nodesByDepth[d.depth]) {
        nodesByDepth[d.depth] = [];
      }
      nodesByDepth[d.depth].push(this);
    });
    const depthsDesc = Object.keys(nodesByDepth)
      .map(Number)
      .sort((a, b) => b - a);

    // Animation sequence:
    // Step 1: Fade in centered sentence words
    tempWords.style("opacity", 0);
    tempWords.transition()
      .duration(700)
      .style("opacity", 1);

    // Step 2: Glide words to their syntax-tree columns
    const moveTransition = tempWords.transition()
      .delay(1300)
      .duration(1100)
      .ease(d3.easeCubicInOut)
      .attr("transform", d => `translate(${d.x},${d.y})`);

    // Step 3: Reveal pastel word backgrounds, then grammar levels bottom-up, then links
    moveTransition.end()
      .then(() => {
        if (token !== renderToken) return Promise.reject(new Error('cancelled'));
        return tempWords.select("rect.text-bg")
          .transition()
          .duration(500)
          .style("opacity", 1)
          .end();
      })
      .then(() => {
        if (token !== renderToken) return;
        let delay = 80;
        let finalNodeEnd = delay;

        depthsDesc.forEach(depth => {
          d3.selectAll(nodesByDepth[depth])
            .transition()
            .delay(delay)
            .duration(550)
            .style("opacity", 1);
          delay += 260;
          finalNodeEnd = delay + 350;
        });

        links.transition()
          .delay(finalNodeEnd)
          .duration(700)
          .style("opacity", 1);

        scheduleNextCycle(token);
      })
      .catch(() => {});
  }

  function cycleTree(token) {
    if (token !== renderToken) {
      return;
    }
    scene.transition()
      .duration(1100)
      .style("opacity", 0)
      .end()
      .then(() => {
        if (token !== renderToken) return;
        scene.style("opacity", 1);
        currentTreeIndex = (currentTreeIndex + 1) % trees.length;
        renderTree(trees[currentTreeIndex]);
      })
      .catch(() => {});
  }

  function handleResize() {
    if (resizeTimer) {
      clearTimeout(resizeTimer);
    }
    resizeTimer = setTimeout(() => {
      if (!isContainerVisible()) {
        clearTimersAndTransitions();
        currentMode = null;
        return;
      }
      const nextMode = getLayoutConfig().mode;
      if (nextMode !== currentMode) {
        scene.style("opacity", 1);
        renderTree(trees[currentTreeIndex]);
      }
    }, 150);
  }

  window.addEventListener('resize', handleResize);

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      clearTimersAndTransitions();
    } else if (isContainerVisible()) {
      scene.style("opacity", 1);
      renderTree(trees[currentTreeIndex]);
    }
  });

  // Wait for fonts if supported so getBBox() measures exact glyph widths
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => renderTree(trees[currentTreeIndex]));
  } else {
    renderTree(trees[currentTreeIndex]);
  }
});
