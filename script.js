document.addEventListener('DOMContentLoaded', () => {
  const modules = {
    dashboard: {
      name: 'Dashboard',
      icon: 'f0db',
      categories: [
        { code: 'f002', type: 'square' }, { code: 'f06e', type: 'square' },
        { code: 'f0ce' }, { code: 'f201' }, { code: 'f46d' },
        { code: 'f005' }, { code: 'f15c' }, { code: 'f080' }
      ],
      sections: [
        {
          title: 'Dashboard Types',
          items: [
            { label: 'Overview', code: 'f06e', active: true },
            { label: 'Executive Summary', code: 'f46d', hasChildren: true, children: [{label: 'Sub Item 1'}, {label: 'Sub Item 2'}] },
            { label: 'Operations Dashboard', code: 'f080', hasChildren: true, children: [{label: 'Sub Item 1'}] },
            { label: 'Financial Dashboard', code: 'f201', hasChildren: true, children: [{label: 'Sub Item 1'}] }
          ]
        },
        {
          title: 'Report Summaries',
          items: [
            { label: 'Weekly Reports', code: 'f15c', hasChildren: true, children: [{label: 'Sub Item 1'}] },
            { label: 'Monthly Insights', code: 'f005', hasChildren: true, children: [{label: 'Sub Item 1'}] },
            { label: 'Quarterly Analysis', code: 'f06e', hasChildren: true, children: [{label: 'Sub Item 1'}] }
          ]
        }
      ]
    },
    tasks: {
      name: 'Tasks',
      icon: 'f0ae',
      categories: [
        { code: 'f067', type: 'square' }, { code: 'f0b0', type: 'square' },
        { code: 'f017' }, { code: 'f110' }, { code: 'f058' },
        { code: 'f024' }, { code: 'f187' }
      ],
      sections: [
        {
          title: 'Quick Actions',
          items: [
            { label: 'New task', code: 'f067' },
            { label: 'Filter tasks', code: 'f0b0' }
          ]
        },
        {
          title: 'My Tasks',
          items: [
            { label: 'Due today', code: 'f017', hasChildren: true, children: [{label: 'Sub Item 1'}] },
            { label: 'In progress', code: 'f110', hasChildren: true, children: [{label: 'Sub Item 1'}] },
            { label: 'Completed', code: 'f058', hasChildren: true, children: [{label: 'Sub Item 1'}] }
          ]
        },
        {
          title: 'Other',
          items: [
            { label: 'Priority tasks', code: 'f024', hasChildren: true, children: [{label: 'Sub Item 1'}] },
            { label: 'Archived', code: 'f187', hasChildren: true, children: [{label: 'Sub Item 1'}] }
          ]
        }
      ]
    },
    messages: {
      name: 'Messages',
      icon: 'f0e0',
      categories: [
        { code: 'f01c', type: 'square' }, { code: 'f1d8', type: 'square' },
        { code: 'f1f8', type: 'square' }, { code: 'f005' },
        { code: 'f0b1' }, { code: 'f007' }
      ],
      sections: [
        {
          title: 'Folders',
          items: [
            { label: 'Inbox', code: 'f01c' }, { label: 'Sent', code: 'f1d8' },
            { label: 'Drafts', code: 'f15c' }, { label: 'Trash', code: 'f1f8' }
          ]
        },
        {
          title: 'Labels',
          items: [
            { label: 'Important', code: 'f005' }, { label: 'Work', code: 'f0b1' },
            { label: 'Personal', code: 'f007' }
          ]
        }
      ]
    }
  };

  const moduleButtons = document.querySelectorAll('.module-btn');
  const catLargeContainer = document.getElementById('categoryLarge');
  const catSmallContainer = document.getElementById('categorySmall');
  const sidePanel = document.getElementById('sidePanel');
  const themeBtn = document.getElementById('themeBtn');
  const expandBtn = document.getElementById('expandBtn');
  const verticalNav = document.getElementById('verticalNav');

  let currentModule = 'dashboard';

  function renderCategories(modName) {
    catLargeContainer.innerHTML = '';
    catSmallContainer.innerHTML = '';
    const cats = modules[modName].categories;
    cats.forEach((cat, index) => {
      const btn = document.createElement('button');
      btn.classList.add('category-btn');
      btn.dataset.index = index;
      const iconSpan = document.createElement('span');
      iconSpan.className = 'fa-icon';
      iconSpan.textContent = String.fromCharCode(parseInt(cat.code, 16));
      btn.appendChild(iconSpan);
      if (cat.type === 'square') {
        btn.classList.add('square');
        catLargeContainer.appendChild(btn);
      } else {
        catSmallContainer.appendChild(btn);
      }
    });
  }

  function renderPanel(modName) {
    const mod = modules[modName];
    sidePanel.innerHTML = '';

    const wrapper = document.createElement('div');
    wrapper.className = 'panel-content-wrapper';

    const header = document.createElement('div');
    header.className = 'panel-header';
    const iconDiv = document.createElement('div');
    iconDiv.className = 'panel-icon';
    const moduleIconSpan = document.createElement('span');
    moduleIconSpan.className = 'fa-icon';
    moduleIconSpan.textContent = String.fromCharCode(parseInt(mod.icon, 16));
    iconDiv.appendChild(moduleIconSpan);
    const titleSpan = document.createElement('span');
    titleSpan.className = 'panel-title';
    titleSpan.textContent = mod.name;
    const closeBtn = document.createElement('button');
    closeBtn.className = 'panel-close';
    closeBtn.setAttribute('aria-label', 'Collapse panel');
    const closeIcon = document.createElement('span');
    closeIcon.className = 'fa-icon';
    closeIcon.textContent = String.fromCharCode(parseInt('f053', 16));
    closeBtn.appendChild(closeIcon);
    header.appendChild(iconDiv);
    header.appendChild(titleSpan);
    header.appendChild(closeBtn);
    wrapper.appendChild(header);

    const searchWrap = document.createElement('div');
    searchWrap.className = 'panel-search';
    const searchInput = document.createElement('input');
    searchInput.type = 'text';
    searchInput.placeholder = 'Search...';
    const searchIcon = document.createElement('span');
    searchIcon.className = 'fa-icon';
    searchIcon.textContent = String.fromCharCode(parseInt('f002', 16));
    searchWrap.appendChild(searchInput);
    searchWrap.appendChild(searchIcon);
    wrapper.appendChild(searchWrap);

    mod.sections.forEach(section => {
      const sectionDiv = document.createElement('div');
      sectionDiv.className = 'section';
      const title = document.createElement('div');
      title.className = 'section-title';
      title.textContent = section.title;
      sectionDiv.appendChild(title);
      section.items.forEach(item => {
        const itemWrapper = document.createElement('div');
        itemWrapper.className = 'item-wrapper';
        const itemDiv = document.createElement('div');
        itemDiv.className = 'item';
        if (item.active) itemDiv.classList.add('active');
        const iconSpan = document.createElement('span');
        iconSpan.className = 'fa-icon';
        iconSpan.textContent = String.fromCharCode(parseInt(item.code, 16));
        const labelSpan = document.createElement('span');
        labelSpan.className = 'label';
        labelSpan.textContent = item.label;
        itemDiv.appendChild(iconSpan);
        itemDiv.appendChild(labelSpan);
        if (item.hasChildren) {
          const arrowSpan = document.createElement('span');
          arrowSpan.className = 'arrow fa-icon';
          arrowSpan.textContent = String.fromCharCode(parseInt('f078', 16));
          itemDiv.appendChild(arrowSpan);
        }
        itemWrapper.appendChild(itemDiv);
        if (item.hasChildren) {
            const subMenu = document.createElement('ul');
            subMenu.className = 'sub-menu';
            item.children.forEach(child => {
                const subItem = document.createElement('li');
                subItem.textContent = child.label;
                subMenu.appendChild(subItem);
            });
            itemWrapper.appendChild(subMenu);
            itemDiv.addEventListener('click', () => {
                itemWrapper.classList.toggle('open');
            });
        }
        sectionDiv.appendChild(itemWrapper);
      });
      wrapper.appendChild(sectionDiv);
    });

    sidePanel.appendChild(wrapper);
  }

  function togglePanel() {
    verticalNav.classList.toggle('is-collapsed');
  }

  function updateThemeIcon(theme) {
    const themeIcon = themeBtn.querySelector('.fa-icon');
    // If the theme is dark, show the sun icon (to switch to light). If light, show moon.
    themeIcon.textContent = String.fromCharCode(parseInt(theme === 'dark' ? 'f185' : 'f186', 16));
  }

  function toggleTheme() {
    const html = document.documentElement;
    const current = html.getAttribute('data-theme') || 'dark';
    const next = current === 'dark' ? 'light' : 'dark';
    html.setAttribute('data-theme', next);
    localStorage.setItem('preferred-theme', next);
    updateThemeIcon(next);
  }

  function init() {
    const storedTheme = localStorage.getItem('preferred-theme') || 'dark';
    document.documentElement.setAttribute('data-theme', storedTheme);
    updateThemeIcon(storedTheme);
    renderCategories(currentModule);
    renderPanel(currentModule);
    moduleButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        const selectedModule = btn.dataset.module;
        if (selectedModule === currentModule) {
          if (verticalNav.classList.contains('is-collapsed')) {
            togglePanel();
          }
          return;
        }
        document.querySelector('.module-btn.active').classList.remove('active');
        btn.classList.add('active');
        currentModule = selectedModule;
        renderCategories(currentModule);
        renderPanel(currentModule);
        // This block was removed to keep the panel open when switching modules.
      });
    });
    sidePanel.addEventListener('click', evt => {
      const target = evt.target;

      // Handle panel close button
      if (target.closest('.panel-close')) {
        togglePanel();
        return;
      }

      // Handle item selection
      const item = target.closest('.item');
      if (item) {
        // De-select the previously active item
        const currentActive = sidePanel.querySelector('.item.active');
        if (currentActive) {
          currentActive.classList.remove('active');
        }
        // Select the new item
        item.classList.add('active');
      }
    });
    themeBtn.addEventListener('click', toggleTheme);

    expandBtn.addEventListener('click', () => {
      togglePanel();
    });
  }

  init();
});