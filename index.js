(function() {
  "use strict";
  function normalizeComponent(scriptExports, render, staticRenderFns, functionalTemplate, injectStyles, scopeId, moduleIdentifier, shadowMode) {
    var options = typeof scriptExports === "function" ? scriptExports.options : scriptExports;
    if (render) {
      options.render = render;
      options.staticRenderFns = staticRenderFns;
      options._compiled = true;
    }
    if (scopeId) {
      options._scopeId = "data-v-" + scopeId;
    }
    return {
      exports: scriptExports,
      options
    };
  }
  const _sfc_main$5 = {
    props: {
      module: Object,
      expanded: Boolean,
      loading: Boolean,
      selected: Boolean,
      values: Object,
      pageUrl: String,
      hasError: Boolean
    },
    data() {
      return {
        currentTab: null,
        sideWidth: 0,
        contentRendered: false
      };
    },
    mounted() {
      const header = this.$el.querySelector(".k-module-header");
      this.sideObserver = new ResizeObserver(() => {
        const max = Math.max(this.$refs.title.offsetWidth, this.$refs.visibility.offsetWidth);
        const minTabs = 50;
        this.sideWidth = 2 * max + minTabs <= header.offsetWidth ? max : 0;
      });
      this.sideObserver.observe(this.$refs.title);
      this.sideObserver.observe(this.$refs.visibility);
      this.sideObserver.observe(header);
      this.trackContentRender();
    },
    beforeDestroy() {
      var _a, _b;
      (_a = this.sideObserver) == null ? void 0 : _a.disconnect();
      (_b = this.contentObserver) == null ? void 0 : _b.disconnect();
      clearTimeout(this.contentTimeout);
    },
    watch: {
      contentReady(ready) {
        if (ready) this.trackContentRender();
        else this.contentRendered = false;
      }
    },
    computed: {
      permissions() {
        return this.module.permissions || {};
      },
      disabled() {
        return !this.permissions.update;
      },
      contentReady() {
        if (!this.module.hasFields) return true;
        return !!this.values && Object.keys(this.values).length > 0;
      },
      isAwaitingContent() {
        if (!this.expanded || !this.module.hasFields || this.module.hasTemplate === false) {
          return false;
        }
        return this.contentReady && !this.contentRendered;
      },
      activeTab() {
        return this.currentTab || this.module.tabs[0] && this.module.tabs[0].name;
      },
      tabs() {
        return this.module.tabs.map(({ link, ...tab }) => tab);
      },
      toolbar() {
        const p = this.permissions;
        return [
          {
            icon: "edit",
            title: this.$t("edit"),
            click: () => this.$go(this.module.link)
          },
          ...this.module.previewUrl ? [{
            icon: "open",
            title: this.$t("preview"),
            click: () => window.open(this.module.previewUrl, "_blank"),
            disabled: !p.preview
          }] : [],
          {
            icon: "add",
            title: this.$t("modules.addBelow"),
            click: () => this.$emit("add", 1)
          },
          {
            icon: "trash",
            title: this.$t("delete"),
            click: () => this.$emit("remove"),
            disabled: !p.delete
          },
          {
            icon: "sort",
            title: this.$t("sort"),
            class: "k-sort-handle",
            disabled: !p.sort,
            key: (e) => {
              if (e.key === "ArrowUp") {
                e.preventDefault();
                this.$emit("sort", -1);
              }
              if (e.key === "ArrowDown") {
                e.preventDefault();
                this.$emit("sort", 1);
              }
            }
          },
          {
            icon: "dots",
            dropdown: [
              {
                icon: "edit",
                label: this.$t("edit"),
                click: () => this.$go(this.module.link)
              },
              {
                icon: this.module.hidden ? "preview" : "hidden",
                label: this.module.hidden ? this.$t("publish") : this.$t("modules.unpublish"),
                click: () => this.$emit("toggle-visibility"),
                disabled: !p.update
              },
              ...this.module.previewUrl ? [{
                icon: "open",
                label: this.$t("preview"),
                link: this.module.previewUrl,
                target: "_blank",
                disabled: !p.preview
              }] : [],
              "-",
              {
                icon: "template",
                label: this.$t("modules.changeType"),
                click: () => this.$emit("change-type"),
                disabled: !p.changeTemplate
              },
              {
                icon: "hash",
                label: this.$t("modules.changeAnchor"),
                click: () => this.$emit("change-slug"),
                disabled: !p.changeSlug
              },
              {
                icon: "copy",
                label: this.$t("duplicate"),
                click: () => this.$emit("duplicate"),
                disabled: !p.duplicate
              },
              "-",
              {
                icon: this.expanded ? "collapse" : "expand",
                label: this.expanded ? this.$t("collapse") : this.$t("expand"),
                click: () => this.$emit("toggle")
              },
              "-",
              {
                icon: "add-module-above",
                label: this.$t("modules.addAbove"),
                click: () => this.$emit("add", 0)
              },
              {
                icon: "add-module-below",
                label: this.$t("modules.addBelow"),
                click: () => this.$emit("add", 1)
              },
              "-",
              {
                icon: "trash",
                label: this.$t("delete"),
                click: () => this.$emit("remove"),
                disabled: !p.delete
              }
            ]
          }
        ];
      }
    },
    methods: {
      switchTab(tabName) {
        this.currentTab = tabName;
      },
      // A FieldsSection renders nothing until its request resolves; wait for the
      // mounted .k-section so the card reveals fields, not an empty padding box.
      trackContentRender() {
        if (this.contentRendered) return;
        if (!this.contentReady || !this.module.hasFields || this.module.hasTemplate === false) {
          return;
        }
        this.$nextTick(() => {
          var _a;
          const content = (_a = this.$el) == null ? void 0 : _a.querySelector(".k-module-content");
          if (!content) return;
          const done = () => {
            var _a2;
            this.contentRendered = true;
            (_a2 = this.contentObserver) == null ? void 0 : _a2.disconnect();
            clearTimeout(this.contentTimeout);
          };
          if (content.querySelector(".k-section")) return done();
          this.contentObserver = new MutationObserver(() => {
            if (content.querySelector(".k-section")) done();
          });
          this.contentObserver.observe(content, { childList: true, subtree: true });
          this.contentTimeout = setTimeout(done, 5e3);
        });
      }
    }
  };
  var _sfc_render$5 = function render() {
    var _vm = this, _c = _vm._self._c;
    return _c("div", { staticClass: "k-module", attrs: { "data-module-id": _vm.module.id, "data-hidden": _vm.module.hidden, "data-selected": _vm.selected, "data-disabled": _vm.disabled, "tabindex": "0", "role": "group", "aria-label": _vm.$t("modules.singular") + " " + _vm.module.moduleName }, on: { "focusin": function($event) {
      $event.stopPropagation();
      return _vm.$emit("select");
    } } }, [_c("div", { staticClass: "k-module-body", attrs: { "data-collapsed": !_vm.expanded || _vm.isAwaitingContent } }, [_c("header", { staticClass: "k-module-header", style: { "--side-width": _vm.sideWidth + "px" } }, [_c("div", { ref: "title", staticClass: "k-module-title" }, [_c("button", { staticClass: "k-module-toggle", attrs: { "aria-expanded": String(_vm.expanded), "aria-label": _vm.$t("modules.singular") + " " + _vm.module.moduleName }, on: { "click": function($event) {
      return _vm.$emit("toggle");
    } } }, [_vm.loading || _vm.isAwaitingContent ? _c("k-icon", { attrs: { "type": "loader" } }) : _c("span", { staticClass: "k-module-icon" }, [_c("k-icon", { attrs: { "type": _vm.module.icon } }), _c("k-icon", { attrs: { "type": _vm.expanded ? "angle-up" : "angle-down" } })], 1)], 1), _c("span", { staticClass: "k-module-name", domProps: { "innerHTML": _vm._s(_vm.module.moduleName) } }), _c("button", { staticClass: "k-module-anchor", attrs: { "aria-label": _vm.$t("modules.changeAnchor") + ": " + _vm.module.slug, "disabled": !_vm.permissions.changeSlug }, on: { "click": function($event) {
      return _vm.$emit("change-slug");
    } } }, [_c("span", { staticClass: "k-module-anchor-text" }, [_vm._v(" #" + _vm._s(_vm.module.slug) + " ")])])]), _c("k-drawer-tabs", { staticClass: "k-module-tabs", attrs: { "tab": _vm.activeTab, "tabs": _vm.tabs }, on: { "open": _vm.switchTab } }), _c("button", { ref: "visibility", staticClass: "k-module-visibility", attrs: { "data-hidden": _vm.module.hidden, "aria-label": _vm.module.hidden ? _vm.$t("publish") : _vm.$t("modules.unpublish"), "disabled": !_vm.permissions.update }, on: { "click": function($event) {
      $event.stopPropagation();
      return _vm.$emit("toggle-visibility");
    } } }, [_c("span", [_vm._v(_vm._s(_vm.module.hidden ? _vm.$t("modules.hidden") : _vm.$t("modules.visible")))]), _c("k-icon", { attrs: { "type": _vm.module.hidden ? "hidden" : "preview" } })], 1)], 1), _vm.contentReady ? _c("div", { staticClass: "k-module-content" }, [_vm.module.hasTemplate === false ? _c("k-empty", { directives: [{ name: "show", rawName: "v-show", value: _vm.expanded, expression: "expanded" }], attrs: { "icon": "alert", "layout": "cardlets" } }, [_vm._v(" " + _vm._s(_vm.$t("modules.missingTemplate.info")) + " ")]) : _vm._l(_vm.module.tabs, function(tab) {
      return _c("k-sections", { directives: [{ name: "show", rawName: "v-show", value: _vm.expanded && _vm.activeTab === tab.name, expression: "expanded && activeTab === tab.name" }], key: tab.name, attrs: { "parent": _vm.pageUrl, "tab": tab, "content": _vm.values }, on: { "input": function($event) {
        return _vm.$emit("input", $event);
      } } });
    })], 2) : _vm._e(), _vm.hasError ? _c("k-empty", { staticClass: "k-module-error", attrs: { "icon": "alert", "layout": "cardlets" } }, [_vm._v(" " + _vm._s(_vm.$t("error")) + " ")]) : _vm._e()], 1), _vm.selected ? _c("k-toolbar", { staticClass: "k-module-toolbar", attrs: { "buttons": _vm.toolbar, "data-inline": "true" }, nativeOn: { "mousedown": function($event) {
      $event.preventDefault();
    } } }) : _vm._e()], 1);
  };
  var _sfc_staticRenderFns$5 = [];
  _sfc_render$5._withStripped = true;
  var __component__$5 = /* @__PURE__ */ normalizeComponent(
    _sfc_main$5,
    _sfc_render$5,
    _sfc_staticRenderFns$5,
    false,
    null,
    null
  );
  __component__$5.options.__file = "/Users/nilshoerrmann/Sites/hananils.2026/site/plugins/modules/src/components/ModuleCard.vue";
  const ModuleCard = __component__$5.exports;
  function keepDirtyMarkersOutOfPayloads(panel2) {
    const content = panel2.content;
    if (!content || typeof content.request !== "function" || content.request._stripsMarkers) {
      return;
    }
    const original = content.request.bind(content);
    content.request = (method, values = {}, env = {}) => {
      const clean = Object.fromEntries(
        Object.entries(values).filter(([key]) => !key.startsWith("_modulesChanged_"))
      );
      return original(method, clean, env);
    };
    content.request._stripsMarkers = true;
  }
  const _sfc_main$4 = {
    components: {
      "k-module-card": ModuleCard
    },
    props: {
      name: String,
      parent: String,
      timestamp: Number,
      // The host page's lock state, passed by k-sections
      lock: Object
    },
    data() {
      return {
        headline: "",
        modules: [],
        empty: "",
        link: null,
        canAdd: true,
        min: null,
        max: null,
        expanded: {},
        fieldData: {},
        changes: {},
        serverPendingIds: [],
        loadingModules: {},
        isLoading: true,
        selectedModule: null,
        pendingInsertPosition: null,
        pendingFocusInput: false,
        dragOptions: { handle: ".k-sort-handle" }
      };
    },
    computed: {
      sectionUrl() {
        return this.parent + "/sections/" + this.name;
      },
      isInvalid() {
        if (this.min && this.modules.length < this.min) return true;
        if (this.max && this.modules.length > this.max) return true;
        return false;
      },
      isHostLocked() {
        var _a;
        return ((_a = this.lock) == null ? void 0 : _a.isLocked) === true;
      },
      sectionButtons() {
        if (this.isHostLocked) return [];
        const buttons = [
          { icon: "cog", title: this.$t("options"), click: () => {
            var _a;
            return (_a = this.$refs.options) == null ? void 0 : _a.toggle();
          } }
        ];
        if (this.canAdd) {
          buttons.push({ icon: "add", text: this.$t("add"), click: () => this.add(), responsive: true });
        }
        return buttons;
      },
      dropdownOptions() {
        return [
          {
            text: this.$t("modules.expandAll"),
            icon: "expand",
            click: () => this.expandAll(),
            disabled: this.isFullyExpanded
          },
          {
            text: this.$t("modules.collapseAll"),
            icon: "collapse",
            click: () => this.collapseAll(),
            disabled: this.isFullyCollapsed
          },
          "-",
          {
            text: this.$t("delete.all"),
            icon: "trash",
            click: () => this.$panel.dialog.open({
              component: "k-remove-dialog",
              props: { text: this.$t("modules.deleteAll.confirm") },
              on: {
                submit: async () => {
                  await this.$api.post(this.sectionUrl + "/deleteAll");
                  this.$panel.dialog.close();
                  this.fetch();
                }
              }
            }),
            disabled: !this.modules.length || !this.link
          }
        ];
      },
      isFullyExpanded() {
        return this.modules.length > 0 && this.modules.every((m) => this.expanded[m.id]);
      },
      isFullyCollapsed() {
        return this.modules.length > 0 && this.modules.every((m) => !this.expanded[m.id]);
      }
    },
    watch: {
      timestamp() {
        this.fetch();
      }
    },
    created() {
      var _a;
      keepDirtyMarkersOutOfPayloads(this.$panel);
      this._language = (_a = this.$panel.language) == null ? void 0 : _a.code;
      this.headline = this.$t("modules.plural");
      this.$api.post(this.sectionUrl + "/create-container").then(() => this.fetch());
      this._onPublish = ({ api }) => {
        if (this.isParentApi(api)) this.applyChanges("publish");
      };
      this._onDiscard = ({ api }) => {
        if (this.isParentApi(api)) this.applyChanges("discard");
      };
      this.$events.on("content.publish", this._onPublish);
      this.$events.on("content.discard", this._onDiscard);
    },
    mounted() {
      document.addEventListener("mousedown", this.onClickOutside);
    },
    destroyed() {
      this.$events.off("content.publish", this._onPublish);
      this.$events.off("content.discard", this._onDiscard);
      document.removeEventListener("mousedown", this.onClickOutside);
    },
    methods: {
      async fetch() {
        var _a;
        try {
          const lang = (_a = this.$panel.language) == null ? void 0 : _a.code;
          if (this._language !== void 0 && this._language !== lang) {
            this.fieldData = {};
            this.changes = {};
          }
          this._language = lang;
          const previousIds = new Set(this.modules.map((m) => m.id));
          const previousTemplates = new Map(this.modules.map((m) => [m.id, m.template]));
          const response = await this.$api.get(this.sectionUrl);
          this.headline = response.options.headline;
          this.modules = response.data;
          this.empty = response.options.empty;
          this.link = response.options.link;
          this.canAdd = response.options.add;
          this.min = response.options.min;
          this.max = response.options.max;
          for (const module of this.modules) {
            const prev = previousTemplates.get(module.id);
            if (prev && prev !== module.template) {
              this.$delete(this.fieldData, module.id);
              this.$delete(this.changes, module.id);
              module.hasPendingChanges = false;
              this.$api.post(this.pageUrl(module.id) + "/changes/discard", {}, { silent: true }).catch(() => {
              });
            }
          }
          const collapsed = this.loadCollapsedState();
          const toLoad = this.modules.filter((m) => this.restoreExpandState(m, collapsed));
          this.reconcileState();
          this.positionNewModule(previousIds);
          this.loadFieldsBatch(toLoad, true);
        } catch (e) {
          this.handleError(e);
        } finally {
          this.isLoading = false;
        }
      },
      // Returns true when fields still need loading (deferred to a batched
      // request); otherwise sets the expand state directly.
      restoreExpandState(module, collapsed) {
        if (collapsed.includes(module.id)) {
          this.$set(this.expanded, module.id, false);
          return false;
        }
        if (module.hasFields && (!this.fieldData[module.id] || module.hasPendingChanges)) {
          return true;
        }
        this.$set(this.expanded, module.id, true);
        return false;
      },
      reconcileState() {
        const currentIds = new Set(this.modules.map((m) => m.id));
        const trackingMaps = [this.changes, this.fieldData, this.expanded, this.loadingModules];
        for (const map of trackingMaps) {
          for (const id of Object.keys(map)) {
            if (!currentIds.has(id)) this.$delete(map, id);
          }
        }
        if (this.isHostLocked) {
          this.serverPendingIds = [];
          this.undirtyParent();
          return;
        }
        this.serverPendingIds = this.modules.filter((m) => m.hasPendingChanges && !this.changes[m.id] && !m.isLocked).map((m) => m.id);
        this.syncDirtyState();
      },
      positionNewModule(previousIds) {
        if (this.pendingInsertPosition == null) return;
        const newModule = this.modules.find((m) => !previousIds.has(m.id));
        if (newModule) {
          const ids = this.modules.map((m) => m.id).filter((id) => id !== newModule.id);
          if (this.pendingInsertPosition >= 0) {
            ids.splice(this.pendingInsertPosition, 0, newModule.id);
          } else {
            ids.push(newModule.id);
          }
          this.modules = ids.map(
            (id) => this.modules.find((m) => m.id === id)
          );
          this.onSort();
          this.$nextTick(() => {
            const el = this.$el.querySelector(`[data-module-id="${newModule.id}"]`);
            if (el) el.focus();
            if (this.pendingFocusInput && el) {
              this.pendingFocusInput = false;
              this.focusFirstInput(el);
            }
          });
        }
        this.pendingInsertPosition = null;
      },
      // Mirror Kirby's internal drawer/dialog focus priority: explicit
      // [autofocus] first, then first form control. Polls because the
      // module's fields load asynchronously.
      focusFirstInput(el) {
        const selectors = [
          ".k-module-content :where([autofocus], [data-autofocus])",
          ".k-module-content :where(input:not([type=hidden]), textarea, select, [contenteditable=true], .input-focus)"
        ];
        const deadline = Date.now() + 1e3;
        const tryFocus = () => {
          for (const selector of selectors) {
            const input = el.querySelector(selector);
            if (input) {
              input.focus();
              return;
            }
          }
          if (Date.now() < deadline) setTimeout(tryFocus, 50);
        };
        tryFocus();
      },
      // Batched so loading values isn't one request per module.
      async loadFieldsBatch(modules, reveal = false) {
        for (const m of modules) this.$set(this.loadingModules, m.id, true);
        const CHUNK = 30;
        const tasks = [];
        for (let i = 0; i < modules.length; i += CHUNK) {
          const chunk = modules.slice(i, i + CHUNK);
          tasks.push(
            this.loadFieldsChunk(chunk).then(() => {
              for (const m of chunk) {
                this.$delete(this.loadingModules, m.id);
                if (reveal) this.$set(this.expanded, m.id, true);
              }
            })
          );
        }
        await Promise.all(tasks);
      },
      async loadFieldsChunk(modules) {
        try {
          const response = await this.$api.post(this.sectionUrl + "/fields", {
            ids: modules.map((m) => m.id)
          });
          for (const module of modules) {
            const entry = response[module.id];
            if (!entry || entry.error) {
              this.$set(this.fieldData, module.id, { error: true });
              continue;
            }
            this.$set(this.fieldData, module.id, {
              values: entry.values,
              original: JSON.stringify(entry.values)
            });
            if (entry.moduleName !== void 0) module.moduleName = entry.moduleName;
          }
        } catch (e) {
          this.handleError(e);
          for (const module of modules) {
            this.$set(this.fieldData, module.id, { error: true });
          }
        }
      },
      add(position = -1) {
        if (!this.canAdd || this.isHostLocked) return;
        this.pendingInsertPosition = position;
        this.pendingFocusInput = true;
        this.$dialog("modules/create", {
          query: {
            parent: this.link || this.parent,
            view: this.parent,
            section: this.name
          }
        });
      },
      addAt(module, offset) {
        const index = this.modules.findIndex((m) => m.id === module.id);
        this.add(index + offset);
      },
      async duplicate(module) {
        try {
          this.pendingFocusInput = false;
          const pending = this.changes[module.id];
          if (pending) {
            await this.queueChanges(
              module.id,
              () => this.$api.post(this.pageUrl(module.id) + "/changes/save", pending, { silent: true })
            );
          }
          await this.$api.post(
            this.sectionUrl + "/duplicate/" + this.encodeId(module.id)
          );
          const index = this.modules.findIndex((m) => m.id === module.id);
          this.pendingInsertPosition = index >= 0 ? index + 1 : -1;
          this.fetch();
        } catch (e) {
          this.handleError(e);
        }
      },
      changeType(module) {
        this.$dialog("modules/change-type/" + this.encodeId(module.id), {
          on: {
            // Clear cached fields before refetch so the old k-sections unmounts
            // instead of fetching the old template's section against the new one.
            success: () => {
              this.$delete(this.fieldData, module.id);
              this.$delete(this.changes, module.id);
              this.$panel.dialog.close();
              this.fetch();
            }
          }
        });
      },
      changeSlug(module) {
        this.$dialog("modules/change-slug/" + this.encodeId(module.id));
      },
      async sortModule(module, direction) {
        const index = this.modules.findIndex((m) => m.id === module.id);
        const target = index + direction;
        if (target < 0 || target >= this.modules.length) return;
        const clone = [...this.modules];
        clone.splice(index, 1);
        clone.splice(target, 0, module);
        this.modules = clone;
        this.onSort();
        await this.$nextTick();
        const el = this.$el.querySelector(`[data-module-id="${module.id}"] .k-sort-handle`);
        if (el) el.focus();
      },
      async onSort() {
        const ids = this.modules.map((m) => m.id);
        try {
          await this.$api.post(this.sectionUrl + "/sort", { ids });
        } catch (e) {
          this.handleError(e);
        }
        await this.fetch();
      },
      async toggleVisibility(module) {
        try {
          await this.$api.post(
            this.sectionUrl + "/toggle-visibility/" + this.encodeId(module.id)
          );
          await this.fetch();
          this.$nextTick(() => {
            const el = this.$el.querySelector(`[data-module-id="${module.id}"]`);
            if (el) el.scrollIntoView({ block: "nearest" });
          });
        } catch (e) {
          this.handleError(e);
        }
      },
      remove(module) {
        this.$dialog(this.pageUrl(module.id) + "/delete", {
          query: {
            redirect: this.parent
          }
        });
      },
      // Per-module promise chain: concurrent saves could land out of
      // order, and a publish could beat an in-flight save to the disk.
      queueChanges(moduleId, request) {
        const chains = this._changesChains ?? (this._changesChains = {});
        const next = (chains[moduleId] || Promise.resolve()).then(request, request);
        chains[moduleId] = next.catch(() => {
        });
        return next;
      },
      // Module changes are saved to each module's _changes version immediately,
      // then published/discarded when the parent page is saved/discarded.
      async onInput(module, values) {
        const data = this.fieldData[module.id];
        const unchanged = (data == null ? void 0 : data.original) && JSON.stringify(values) === data.original;
        if (unchanged) {
          this.$delete(this.changes, module.id);
          this.queueChanges(
            module.id,
            () => this.$api.post(this.pageUrl(module.id) + "/changes/discard", {}, { silent: true })
          ).catch(() => {
          });
        } else {
          try {
            await this.queueChanges(
              module.id,
              () => this.$api.post(this.pageUrl(module.id) + "/changes/save", values, { silent: true })
            );
            this.$set(this.changes, module.id, values);
          } catch (e) {
            this.handleError(e);
            return;
          }
        }
        this.syncDirtyState();
      },
      // Triggered by parent page Save/Discard.
      async applyChanges(action) {
        var _a, _b;
        if (this._isApplying) return;
        this._isApplying = true;
        try {
          const currentIds = new Set(this.modules.map((m) => m.id));
          const changedIds = Object.keys(this.changes);
          const allIds = [.../* @__PURE__ */ new Set([...changedIds, ...this.serverPendingIds])].filter((id) => currentIds.has(id));
          if (!allIds.length) {
            this.changes = {};
            this.serverPendingIds = [];
            this.undirtyParent();
            return;
          }
          const results = await Promise.allSettled(
            allIds.map(
              (moduleId) => this.queueChanges(
                moduleId,
                () => this.$api.post(this.pageUrl(moduleId) + "/changes/" + action)
              )
            )
          );
          const succeeded = [];
          const lockFailed = [];
          const otherFailed = [];
          results.forEach((result, i) => {
            var _a2, _b2;
            const id = allIds[i];
            if (result.status === "fulfilled") succeeded.push(id);
            else if ((_b2 = (_a2 = result.reason) == null ? void 0 : _a2.details) == null ? void 0 : _b2.isLocked) lockFailed.push(id);
            else otherFailed.push({ id, reason: result.reason });
          });
          for (const id of succeeded) this.$delete(this.changes, id);
          this.serverPendingIds = this.serverPendingIds.filter(
            (id) => !succeeded.includes(id)
          );
          if (lockFailed.length > 0) {
            this.$panel.notification.error(this.$t("modules.lock.applyFailed"));
          }
          for (const { id, reason } of otherFailed) {
            const name = ((_a = this.modules.find((m) => m.id === id)) == null ? void 0 : _a.moduleName) || id;
            this.$panel.notification.error({
              message: `${name}: ${(reason == null ? void 0 : reason.message) || this.$t("error")}`,
              details: reason == null ? void 0 : reason.details
            });
          }
          if (lockFailed.length > 0 || otherFailed.length > 0) {
            await this.fetch();
            const firstFailed = lockFailed[0] || ((_b = otherFailed[0]) == null ? void 0 : _b.id);
            if (firstFailed) this.revealModule(firstFailed);
          } else {
            await this.loadFieldsBatch(
              this.modules.filter(
                (m) => succeeded.includes(m.id) && this.expanded[m.id] && m.hasFields
              )
            );
            if (Object.keys(this.changes).length === 0 && this.serverPendingIds.length === 0) {
              this.undirtyParent();
            }
          }
        } finally {
          this._isApplying = false;
        }
      },
      currentValues(moduleId) {
        var _a;
        return this.changes[moduleId] || ((_a = this.fieldData[moduleId]) == null ? void 0 : _a.values) || {};
      },
      // Section-scoped key — multiple modules sections dirty independently.
      // Never persisted: keepDirtyMarkersOutOfPayloads() strips it.
      dirtyParent() {
        this.$panel.content.merge({ [`_modulesChanged_${this.name}`]: String(Date.now()) });
      },
      undirtyParent() {
        this.$panel.content.merge({ [`_modulesChanged_${this.name}`]: void 0 });
      },
      syncDirtyState() {
        const hasChanges = this.serverPendingIds.length > 0 || Object.keys(this.changes).length > 0;
        if (hasChanges) {
          this.dirtyParent();
        } else {
          this.undirtyParent();
        }
      },
      // Collapsed state persists in localStorage per page + section name.
      async toggle(module) {
        if (this.expanded[module.id]) {
          this.$set(this.expanded, module.id, false);
          this.saveCollapsedState();
          return;
        }
        if (module.hasFields && !this.fieldData[module.id]) {
          await this.loadFieldsBatch([module]);
        }
        this.$set(this.expanded, module.id, true);
        this.saveCollapsedState();
      },
      saveCollapsedState() {
        const key = "kirby-modules:" + this.parent + ":" + this.name;
        const ids = Object.keys(this.expanded).filter(
          (id) => !this.expanded[id]
        );
        localStorage.setItem(key, JSON.stringify(ids));
      },
      loadCollapsedState() {
        const key = "kirby-modules:" + this.parent + ":" + this.name;
        try {
          const stored = localStorage.getItem(key);
          return stored ? JSON.parse(stored) : [];
        } catch (e) {
          return [];
        }
      },
      async expandAll() {
        const toLoad = this.modules.filter(
          (m) => !this.expanded[m.id] && m.hasFields && !this.fieldData[m.id]
        );
        await this.loadFieldsBatch(toLoad);
        for (const m of this.modules) {
          this.$set(this.expanded, m.id, true);
        }
        this.saveCollapsedState();
      },
      collapseAll() {
        for (const m of this.modules) {
          this.$set(this.expanded, m.id, false);
        }
        this.saveCollapsedState();
      },
      select(module) {
        this.selectedModule = module.id;
      },
      async revealModule(id) {
        const module = this.modules.find((m) => m.id === id);
        if (!module) return;
        if (!this.expanded[id]) await this.toggle(module);
        await this.$nextTick();
        const el = this.$el.querySelector(`[data-module-id="${id}"]`);
        el == null ? void 0 : el.scrollIntoView({ block: "nearest", behavior: "smooth" });
        el == null ? void 0 : el.focus();
      },
      onClickOutside(e) {
        const clickedModule = e.target.closest(".k-module");
        if (clickedModule && this.$el.contains(clickedModule)) return;
        if (e.target.closest(".k-dialog, .k-drawer")) return;
        this.selectedModule = null;
      },
      // SiteView passes parent="site" (no slash) but content events use "/site"
      isParentApi(api) {
        return (api == null ? void 0 : api.replace(/^\//, "")) === this.parent.replace(/^\//, "");
      },
      handleError(e) {
        var _a;
        if ((_a = e == null ? void 0 : e.details) == null ? void 0 : _a.isLocked) {
          this.$panel.view.reload();
          return;
        }
        this.$panel.notification.error(e || this.$t("error"));
      },
      encodeId(id) {
        return id.replace(/\//g, "+");
      },
      pageUrl(moduleId) {
        return "pages/" + this.encodeId(moduleId);
      }
    }
  };
  var _sfc_render$4 = function render() {
    var _vm = this, _c = _vm._self._c;
    return _c("k-section", { staticClass: "k-modules-section", attrs: { "headline": _vm.headline, "buttons": _vm.sectionButtons, "required": Boolean(_vm.min), "invalid": _vm.isInvalid } }, [_c("k-dropdown-content", { ref: "options", attrs: { "options": _vm.dropdownOptions, "align-x": "end" } }), _vm.isLoading ? _c("k-loader") : !_vm.modules.length ? _c("k-empty", { attrs: { "icon": "box" }, on: { "click": function($event) {
      return _vm.add();
    } } }, [_vm._v(" " + _vm._s(_vm.empty) + " ")]) : _c("k-draggable", { staticClass: "k-modules-list dense", attrs: { "list": _vm.modules, "options": _vm.dragOptions }, on: { "sort": _vm.onSort } }, _vm._l(_vm.modules, function(module) {
      return _c("k-module-card", { key: module.id + ":" + module.template, attrs: { "module": module, "expanded": _vm.expanded[module.id] === true, "loading": !!_vm.loadingModules[module.id], "selected": _vm.selectedModule === module.id, "values": _vm.currentValues(module.id), "page-url": _vm.pageUrl(module.id), "has-error": !!(_vm.fieldData[module.id] && _vm.fieldData[module.id].error) }, on: { "toggle": function($event) {
        return _vm.toggle(module);
      }, "toggle-visibility": function($event) {
        return _vm.toggleVisibility(module);
      }, "select": function($event) {
        return _vm.select(module);
      }, "input": function($event) {
        return _vm.onInput(module, $event);
      }, "add": function($event) {
        return _vm.addAt(module, $event);
      }, "remove": function($event) {
        return _vm.remove(module);
      }, "duplicate": function($event) {
        return _vm.duplicate(module);
      }, "change-type": function($event) {
        return _vm.changeType(module);
      }, "change-slug": function($event) {
        return _vm.changeSlug(module);
      }, "sort": function($event) {
        return _vm.sortModule(module, $event);
      } } });
    }), 1), !_vm.isLoading && _vm.modules.length && _vm.canAdd ? _c("footer", [_c("k-button", { attrs: { "icon": "add", "size": "xs", "variant": "filled", "title": _vm.$t("add") }, on: { "click": function($event) {
      return _vm.add();
    } } })], 1) : _vm._e()], 1);
  };
  var _sfc_staticRenderFns$4 = [];
  _sfc_render$4._withStripped = true;
  var __component__$4 = /* @__PURE__ */ normalizeComponent(
    _sfc_main$4,
    _sfc_render$4,
    _sfc_staticRenderFns$4,
    false,
    null,
    "7a85869b"
  );
  __component__$4.options.__file = "/Users/nilshoerrmann/Sites/hananils.2026/site/plugins/modules/src/components/ModulesSection.vue";
  const ModulesSection = __component__$4.exports;
  const _sfc_main$3 = {
    props: {
      types: { type: Array, default: () => [] },
      selected: String
    },
    computed: {
      hasPreviews() {
        return this.types.some((type) => type.preview);
      },
      typeOptions() {
        return this.types.map((type) => ({
          value: type.name,
          text: type.title,
          disabled: type.disabled
        }));
      }
    },
    methods: {
      image(type) {
        if (type.preview) {
          return { src: type.preview, cover: true, ratio: "16/9", back: "pattern" };
        }
        return {
          icon: type.icon || "box",
          ratio: "16/9",
          back: "pattern",
          color: "var(--color-white)"
        };
      }
    }
  };
  var _sfc_render$3 = function render() {
    var _vm = this, _c = _vm._self._c;
    return _c("div", { staticClass: "k-module-type-field" }, [_vm.hasPreviews ? [_c("header", { staticClass: "k-field-header" }, [_c("label", { staticClass: "k-label k-field-label" }, [_c("span", { staticClass: "k-label-text" }, [_vm._v(_vm._s(_vm.$t("modules.create.type")))])])]), _c("k-navigate", { staticClass: "k-module-types" }, _vm._l(_vm.types, function(type) {
      return _c("button", { key: type.name, staticClass: "k-module-type", attrs: { "type": "button", "aria-current": type.name === _vm.selected, "aria-label": type.title, "disabled": type.disabled }, on: { "click": function($event) {
        return _vm.$emit("select", type.name);
      } } }, [_c("k-item-image", { staticClass: "k-module-type-image", attrs: { "image": _vm.image(type), "layout": "cards" } }), _c("span", { staticClass: "k-module-type-label" }, [_vm._v(_vm._s(type.title))])], 1);
    }), 0)] : _c("k-select-field", { attrs: { "label": _vm.$t("modules.create.type"), "options": _vm.typeOptions, "value": _vm.selected, "empty": false, "required": true }, on: { "input": function($event) {
      return _vm.$emit("select", $event);
    } } })], 2);
  };
  var _sfc_staticRenderFns$3 = [];
  _sfc_render$3._withStripped = true;
  var __component__$3 = /* @__PURE__ */ normalizeComponent(
    _sfc_main$3,
    _sfc_render$3,
    _sfc_staticRenderFns$3,
    false,
    null,
    "c0c9c91d"
  );
  __component__$3.options.__file = "/Users/nilshoerrmann/Sites/hananils.2026/site/plugins/modules/src/components/ModuleTypeGrid.vue";
  const ModuleTypeGrid = __component__$3.exports;
  const _sfc_main$2 = {
    extends: "k-page-create-dialog"
  };
  var _sfc_render$2 = function render() {
    var _vm = this, _c = _vm._self._c;
    return _c("k-form-dialog", _vm._b({ ref: "dialog", staticClass: "k-module-create-dialog", attrs: { "size": "large" }, on: { "cancel": function($event) {
      return _vm.$emit("cancel");
    }, "submit": function($event) {
      return _vm.$emit("submit", _vm.value);
    } } }, "k-form-dialog", _vm.$props, false), [_vm.blueprints.length > 1 ? _c("k-module-type-grid", { attrs: { "types": _vm.blueprints, "selected": _vm.template }, on: { "select": _vm.pick } }) : _vm._e(), _c("k-dialog-fields", { attrs: { "fields": _vm.fields, "value": _vm.value }, on: { "input": function($event) {
      return _vm.$emit("input", $event);
    }, "submit": function($event) {
      return _vm.$emit("submit", $event);
    } } })], 1);
  };
  var _sfc_staticRenderFns$2 = [];
  _sfc_render$2._withStripped = true;
  var __component__$2 = /* @__PURE__ */ normalizeComponent(
    _sfc_main$2,
    _sfc_render$2,
    _sfc_staticRenderFns$2,
    false,
    null,
    "2c6ae430"
  );
  __component__$2.options.__file = "/Users/nilshoerrmann/Sites/hananils.2026/site/plugins/modules/src/components/ModuleCreateDialog.vue";
  const ModuleCreateDialog = __component__$2.exports;
  const _sfc_main$1 = {
    extends: "k-form-dialog",
    props: {
      blueprints: { type: Array, default: () => [] }
    },
    methods: {
      select(name) {
        this.$emit("input", { ...this.value, template: name });
      }
    }
  };
  var _sfc_render$1 = function render() {
    var _vm = this, _c = _vm._self._c;
    return _c("k-form-dialog", _vm._b({ ref: "dialog", staticClass: "k-module-change-type-dialog", attrs: { "size": "large" }, on: { "cancel": function($event) {
      return _vm.$emit("cancel");
    }, "submit": function($event) {
      return _vm.$emit("submit", _vm.value);
    } } }, "k-form-dialog", _vm.$props, false), [_c("k-module-type-grid", { attrs: { "types": _vm.blueprints, "selected": _vm.value.template }, on: { "select": _vm.select } })], 1);
  };
  var _sfc_staticRenderFns$1 = [];
  _sfc_render$1._withStripped = true;
  var __component__$1 = /* @__PURE__ */ normalizeComponent(
    _sfc_main$1,
    _sfc_render$1,
    _sfc_staticRenderFns$1,
    false,
    null,
    null
  );
  __component__$1.options.__file = "/Users/nilshoerrmann/Sites/hananils.2026/site/plugins/modules/src/components/ModuleChangeTypeDialog.vue";
  const ModuleChangeTypeDialog = __component__$1.exports;
  const _sfc_main = {
    props: {
      license: {
        type: Object,
        default: () => ({})
      },
      cancelButton: {
        default: false
      },
      submitButton: {
        default: false
      }
    }
  };
  var _sfc_render = function render() {
    var _vm = this, _c = _vm._self._c;
    return _c("k-dialog", { staticClass: "k-modules-license-dialog", attrs: { "size": "large", "cancel-button": _vm.cancelButton, "submit-button": _vm.submitButton, "visible": true }, on: { "cancel": function($event) {
      return _vm.$emit("cancel");
    } } }, [_c("k-bar", { staticClass: "k-modules-license-header" }, [_c("h2", { staticClass: "k-headline" }, [_vm._v(" Kirby Modules ")]), _c("k-button", { attrs: { "text": _vm.$t("remove"), "icon": "trash", "size": "xs", "variant": "filled", "dialog": "modules/remove-license" } })], 1), _c("div", { staticClass: "k-table" }, [_c("table", { staticClass: "k-modules-license-table" }, [_c("tbody", [_vm.license.code ? _c("tr", [_c("th", { attrs: { "data-mobile": "true" } }, [_vm._v(_vm._s(_vm.$t("license.code")))]), _c("td", { staticClass: "k-text", attrs: { "data-mobile": "true" } }, [_c("code", [_vm._v(_vm._s(_vm.license.code))])])]) : _vm._e(), _vm.license.version ? _c("tr", [_c("th", { attrs: { "data-mobile": "true" } }, [_vm._v(_vm._s(_vm.$t("version")))]), _c("td", { attrs: { "data-mobile": "true" } }, [_vm._v(_vm._s(_vm.license.version))])]) : _vm._e()])])]), _c("p", { staticClass: "k-modules-license-thanks" }, [_vm._v(" " + _vm._s(_vm.$t("modules.license.active.info")) + " ")])], 1);
  };
  var _sfc_staticRenderFns = [];
  _sfc_render._withStripped = true;
  var __component__ = /* @__PURE__ */ normalizeComponent(
    _sfc_main,
    _sfc_render,
    _sfc_staticRenderFns,
    false,
    null,
    null
  );
  __component__.options.__file = "/Users/nilshoerrmann/Sites/hananils.2026/site/plugins/modules/src/components/ModulesLicenseDialog.vue";
  const ModulesLicenseDialog = __component__.exports;
  panel.plugin("medienbaecker/modules", {
    components: {
      "k-modules-section": ModulesSection,
      "k-module-type-grid": ModuleTypeGrid,
      "k-module-create-dialog": ModuleCreateDialog,
      "k-module-change-type-dialog": ModuleChangeTypeDialog,
      "k-modules-license-dialog": ModulesLicenseDialog
    },
    icons: {
      "add-module-above": '<svg width="24" height="24" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M11 9V5H13V9H17V11H13V15H11V11H7V9H11ZM12 20C6.47715 20 2 15.5228 2 10C2 4.47715 6.47715 0 12 0C17.5228 0 22 4.47715 22 10C22 15.5228 17.5228 20 12 20ZM12 18C16.4183 18 20 14.4183 20 10C20 5.58172 16.4183 2 12 2C7.58172 2 4 5.58172 4 10C4 14.4183 7.58172 18 12 18Z"/><path d="M21 23C21 22.4477 20.5523 22 20 22H4C3.44772 22 3 22.4477 3 23C3 23.5523 3.44772 24 4 24H5.00001H19H20C20.5523 24 21 23.5523 21 23Z"/></svg>',
      "add-module-below": '<svg width="24" height="24" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M11 15V19H13V15H17V13H13V9H11V13H7V15H11ZM12 4C6.47715 4 2 8.4772 2 14C2 19.5229 6.47715 24 12 24C17.5228 24 22 19.5229 22 14C22 8.4772 17.5228 4 12 4ZM12 6C16.4183 6 20 9.5817 20 14C20 18.4183 16.4183 22 12 22C7.58172 22 4 18.4183 4 14C4 9.5817 7.58172 6 12 6Z"/><path d="M21 1C21 1.5523 20.5523 2 20 2H4C3.44772 2 3 1.5523 3 1C3 0.4477 3.44772 0 4 0H5.00001H19H20C20.5523 0 21 0.4477 21 1Z"/></svg>',
      hash: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M7.78428 14L8.2047 10H4V8H8.41491L8.94043 3H10.9514L10.4259 8H14.4149L14.9404 3H16.9514L16.4259 8H20V10H16.2157L15.7953 14H20V16H15.5851L15.0596 21H13.0486L13.5741 16H9.58509L9.05957 21H7.04855L7.57407 16H4V14H7.78428ZM9.7953 14H13.7843L14.2047 10H10.2157L9.7953 14Z"></path></svg>',
      modules: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M4 5H20V3H4V5ZM20 9H4V7H20V9ZM3 11H10V13H14V11H21V20C21 20.5523 20.5523 21 20 21H4C3.44772 21 3 20.5523 3 20V11ZM16 13V15H8V13H5V19H19V13H16Z"></path></svg>'
    }
  });
})();
