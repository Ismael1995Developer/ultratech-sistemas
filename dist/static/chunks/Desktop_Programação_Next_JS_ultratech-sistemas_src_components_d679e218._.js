(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([
  typeof document === "object" ? document.currentScript : undefined,
  "[project]/Desktop/Programação/Next.JS/ultratech-sistemas/src/components/ContactForm.tsx [app-client] (ecmascript)",
  (__turbopack_context__) => {
    "use strict";

    __turbopack_context__.s(["default", () => ContactForm]);
    var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Programa$e7e3$o$2f$Next$2e$JS$2f$ultratech$2d$sistemas$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i(
        "[project]/Desktop/Programação/Next.JS/ultratech-sistemas/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)"
      );
    var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Programa$e7e3$o$2f$Next$2e$JS$2f$ultratech$2d$sistemas$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i(
        "[project]/Desktop/Programação/Next.JS/ultratech-sistemas/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)"
      );
    var _s = __turbopack_context__.k.signature();
    ("use client");
    function ContactForm(param) {
      let { serviceName, className = "", onClose } = param;
      _s();
      const [formData, setFormData] = (0,
      __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Programa$e7e3$o$2f$Next$2e$JS$2f$ultratech$2d$sistemas$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
        "useState"
      ])({
        name: "",
        clientType: "",
        phone: "",
        email: "",
        message: "",
      });
      const [isSubmitting, setIsSubmitting] = (0,
      __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Programa$e7e3$o$2f$Next$2e$JS$2f$ultratech$2d$sistemas$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
        "useState"
      ])(false);
      const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
          ...prev,
          [name]: value,
        }));
      };
      const generateWhatsAppMessage = () => {
        const clientTypeLabels = {
          integrador: "Integrador",
          "cliente-final": "Cliente Final",
          instalador: "Instalador",
        };
        const serviceText = serviceName ? "\n\n*Serviço de interesse:* ".concat(serviceName) : "";
        const clientTypeText = formData.clientType
          ? "\n*Tipo de cliente:* ".concat(clientTypeLabels[formData.clientType])
          : "";
        return "Olá! Gostaria de solicitar informações sobre os serviços da Ultratech Sistemas.\n\n*Dados do contato:*\n*Nome:* "
          .concat(formData.name, "\n*Telefone:* ")
          .concat(formData.phone, "\n*Email:* ")
          .concat(formData.email)
          .concat(clientTypeText)
          .concat(serviceText, "\n\n*Mensagem:* ")
          .concat(formData.message || "Gostaria de mais informações sobre os serviços oferecidos.");
      };
      const handleSubmit = (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        const whatsappMessage = generateWhatsAppMessage();
        const whatsappUrl = "https://wa.me/5554999961487?text=".concat(
          encodeURIComponent(whatsappMessage)
        );
        // Abre o WhatsApp
        window.open(whatsappUrl, "_blank");
        // Reset do formulário após um pequeno delay
        setTimeout(() => {
          setFormData({
            name: "",
            clientType: "",
            phone: "",
            email: "",
            message: "",
          });
          setIsSubmitting(false);
          // Fecha o modal se a função onClose estiver disponível
          if (onClose) {
            onClose();
          }
        }, 1000);
      };
      return /*#__PURE__*/ (0,
      __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Programa$e7e3$o$2f$Next$2e$JS$2f$ultratech$2d$sistemas$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
        "jsxDEV"
      ])(
        "div",
        {
          className: "bg-white rounded-xl p-8 shadow-lg ".concat(className),
          children: [
            !onClose &&
              /*#__PURE__*/ (0,
              __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Programa$e7e3$o$2f$Next$2e$JS$2f$ultratech$2d$sistemas$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                "jsxDEV"
              ])(
                "div",
                {
                  className: "text-center mb-6",
                  children: [
                    /*#__PURE__*/ (0,
                    __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Programa$e7e3$o$2f$Next$2e$JS$2f$ultratech$2d$sistemas$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                      "jsxDEV"
                    ])(
                      "h3",
                      {
                        className: "text-2xl font-bold text-gray-800 mb-2",
                        children: "Entre em Contato Conosco",
                      },
                      void 0,
                      false,
                      {
                        fileName:
                          "[project]/Desktop/Programação/Next.JS/ultratech-sistemas/src/components/ContactForm.tsx",
                        lineNumber: 87,
                        columnNumber: 11,
                      },
                      this
                    ),
                    /*#__PURE__*/ (0,
                    __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Programa$e7e3$o$2f$Next$2e$JS$2f$ultratech$2d$sistemas$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                      "jsxDEV"
                    ])(
                      "p",
                      {
                        className: "text-gray-600",
                        children: "Preencha os dados abaixo e será direcionado para o WhatsApp",
                      },
                      void 0,
                      false,
                      {
                        fileName:
                          "[project]/Desktop/Programação/Next.JS/ultratech-sistemas/src/components/ContactForm.tsx",
                        lineNumber: 88,
                        columnNumber: 11,
                      },
                      this
                    ),
                  ],
                },
                void 0,
                true,
                {
                  fileName:
                    "[project]/Desktop/Programação/Next.JS/ultratech-sistemas/src/components/ContactForm.tsx",
                  lineNumber: 86,
                  columnNumber: 9,
                },
                this
              ),
            /*#__PURE__*/ (0,
            __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Programa$e7e3$o$2f$Next$2e$JS$2f$ultratech$2d$sistemas$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
              "jsxDEV"
            ])(
              "form",
              {
                onSubmit: handleSubmit,
                className: "space-y-6",
                children: [
                  /*#__PURE__*/ (0,
                  __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Programa$e7e3$o$2f$Next$2e$JS$2f$ultratech$2d$sistemas$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                    "jsxDEV"
                  ])(
                    "div",
                    {
                      className: "grid md:grid-cols-2 gap-4",
                      children: [
                        /*#__PURE__*/ (0,
                        __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Programa$e7e3$o$2f$Next$2e$JS$2f$ultratech$2d$sistemas$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                          "jsxDEV"
                        ])(
                          "div",
                          {
                            children: [
                              /*#__PURE__*/ (0,
                              __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Programa$e7e3$o$2f$Next$2e$JS$2f$ultratech$2d$sistemas$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                "jsxDEV"
                              ])(
                                "label",
                                {
                                  htmlFor: "name",
                                  className: "block text-sm font-medium text-gray-700 mb-2",
                                  children: "Nome Completo *",
                                },
                                void 0,
                                false,
                                {
                                  fileName:
                                    "[project]/Desktop/Programação/Next.JS/ultratech-sistemas/src/components/ContactForm.tsx",
                                  lineNumber: 97,
                                  columnNumber: 13,
                                },
                                this
                              ),
                              /*#__PURE__*/ (0,
                              __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Programa$e7e3$o$2f$Next$2e$JS$2f$ultratech$2d$sistemas$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                "jsxDEV"
                              ])(
                                "input",
                                {
                                  type: "text",
                                  id: "name",
                                  name: "name",
                                  value: formData.name,
                                  onChange: handleInputChange,
                                  required: true,
                                  className:
                                    "w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent",
                                  placeholder: "Seu nome completo",
                                },
                                void 0,
                                false,
                                {
                                  fileName:
                                    "[project]/Desktop/Programação/Next.JS/ultratech-sistemas/src/components/ContactForm.tsx",
                                  lineNumber: 100,
                                  columnNumber: 13,
                                },
                                this
                              ),
                            ],
                          },
                          void 0,
                          true,
                          {
                            fileName:
                              "[project]/Desktop/Programação/Next.JS/ultratech-sistemas/src/components/ContactForm.tsx",
                            lineNumber: 96,
                            columnNumber: 11,
                          },
                          this
                        ),
                        /*#__PURE__*/ (0,
                        __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Programa$e7e3$o$2f$Next$2e$JS$2f$ultratech$2d$sistemas$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                          "jsxDEV"
                        ])(
                          "div",
                          {
                            children: [
                              /*#__PURE__*/ (0,
                              __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Programa$e7e3$o$2f$Next$2e$JS$2f$ultratech$2d$sistemas$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                "jsxDEV"
                              ])(
                                "label",
                                {
                                  htmlFor: "clientType",
                                  className: "block text-sm font-medium text-gray-700 mb-2",
                                  children: "Tipo de Cliente *",
                                },
                                void 0,
                                false,
                                {
                                  fileName:
                                    "[project]/Desktop/Programação/Next.JS/ultratech-sistemas/src/components/ContactForm.tsx",
                                  lineNumber: 113,
                                  columnNumber: 13,
                                },
                                this
                              ),
                              /*#__PURE__*/ (0,
                              __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Programa$e7e3$o$2f$Next$2e$JS$2f$ultratech$2d$sistemas$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                "jsxDEV"
                              ])(
                                "select",
                                {
                                  id: "clientType",
                                  name: "clientType",
                                  value: formData.clientType,
                                  onChange: handleInputChange,
                                  required: true,
                                  className:
                                    "w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent",
                                  children: [
                                    /*#__PURE__*/ (0,
                                    __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Programa$e7e3$o$2f$Next$2e$JS$2f$ultratech$2d$sistemas$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                      "jsxDEV"
                                    ])(
                                      "option",
                                      {
                                        value: "",
                                        children: "Selecione uma opção",
                                      },
                                      void 0,
                                      false,
                                      {
                                        fileName:
                                          "[project]/Desktop/Programação/Next.JS/ultratech-sistemas/src/components/ContactForm.tsx",
                                        lineNumber: 124,
                                        columnNumber: 15,
                                      },
                                      this
                                    ),
                                    /*#__PURE__*/ (0,
                                    __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Programa$e7e3$o$2f$Next$2e$JS$2f$ultratech$2d$sistemas$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                      "jsxDEV"
                                    ])(
                                      "option",
                                      {
                                        value: "integrador",
                                        children: "Integrador",
                                      },
                                      void 0,
                                      false,
                                      {
                                        fileName:
                                          "[project]/Desktop/Programação/Next.JS/ultratech-sistemas/src/components/ContactForm.tsx",
                                        lineNumber: 125,
                                        columnNumber: 15,
                                      },
                                      this
                                    ),
                                    /*#__PURE__*/ (0,
                                    __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Programa$e7e3$o$2f$Next$2e$JS$2f$ultratech$2d$sistemas$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                      "jsxDEV"
                                    ])(
                                      "option",
                                      {
                                        value: "cliente-final",
                                        children: "Cliente Final",
                                      },
                                      void 0,
                                      false,
                                      {
                                        fileName:
                                          "[project]/Desktop/Programação/Next.JS/ultratech-sistemas/src/components/ContactForm.tsx",
                                        lineNumber: 126,
                                        columnNumber: 15,
                                      },
                                      this
                                    ),
                                    /*#__PURE__*/ (0,
                                    __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Programa$e7e3$o$2f$Next$2e$JS$2f$ultratech$2d$sistemas$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                      "jsxDEV"
                                    ])(
                                      "option",
                                      {
                                        value: "instalador",
                                        children: "Instalador",
                                      },
                                      void 0,
                                      false,
                                      {
                                        fileName:
                                          "[project]/Desktop/Programação/Next.JS/ultratech-sistemas/src/components/ContactForm.tsx",
                                        lineNumber: 127,
                                        columnNumber: 15,
                                      },
                                      this
                                    ),
                                  ],
                                },
                                void 0,
                                true,
                                {
                                  fileName:
                                    "[project]/Desktop/Programação/Next.JS/ultratech-sistemas/src/components/ContactForm.tsx",
                                  lineNumber: 116,
                                  columnNumber: 13,
                                },
                                this
                              ),
                            ],
                          },
                          void 0,
                          true,
                          {
                            fileName:
                              "[project]/Desktop/Programação/Next.JS/ultratech-sistemas/src/components/ContactForm.tsx",
                            lineNumber: 112,
                            columnNumber: 11,
                          },
                          this
                        ),
                      ],
                    },
                    void 0,
                    true,
                    {
                      fileName:
                        "[project]/Desktop/Programação/Next.JS/ultratech-sistemas/src/components/ContactForm.tsx",
                      lineNumber: 95,
                      columnNumber: 9,
                    },
                    this
                  ),
                  /*#__PURE__*/ (0,
                  __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Programa$e7e3$o$2f$Next$2e$JS$2f$ultratech$2d$sistemas$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                    "jsxDEV"
                  ])(
                    "div",
                    {
                      className: "grid md:grid-cols-2 gap-4",
                      children: [
                        /*#__PURE__*/ (0,
                        __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Programa$e7e3$o$2f$Next$2e$JS$2f$ultratech$2d$sistemas$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                          "jsxDEV"
                        ])(
                          "div",
                          {
                            children: [
                              /*#__PURE__*/ (0,
                              __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Programa$e7e3$o$2f$Next$2e$JS$2f$ultratech$2d$sistemas$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                "jsxDEV"
                              ])(
                                "label",
                                {
                                  htmlFor: "phone",
                                  className: "block text-sm font-medium text-gray-700 mb-2",
                                  children: "Telefone/WhatsApp *",
                                },
                                void 0,
                                false,
                                {
                                  fileName:
                                    "[project]/Desktop/Programação/Next.JS/ultratech-sistemas/src/components/ContactForm.tsx",
                                  lineNumber: 134,
                                  columnNumber: 13,
                                },
                                this
                              ),
                              /*#__PURE__*/ (0,
                              __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Programa$e7e3$o$2f$Next$2e$JS$2f$ultratech$2d$sistemas$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                "jsxDEV"
                              ])(
                                "input",
                                {
                                  type: "tel",
                                  id: "phone",
                                  name: "phone",
                                  value: formData.phone,
                                  onChange: handleInputChange,
                                  required: true,
                                  className:
                                    "w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent",
                                  placeholder: "(54) 99999-9999",
                                },
                                void 0,
                                false,
                                {
                                  fileName:
                                    "[project]/Desktop/Programação/Next.JS/ultratech-sistemas/src/components/ContactForm.tsx",
                                  lineNumber: 137,
                                  columnNumber: 13,
                                },
                                this
                              ),
                            ],
                          },
                          void 0,
                          true,
                          {
                            fileName:
                              "[project]/Desktop/Programação/Next.JS/ultratech-sistemas/src/components/ContactForm.tsx",
                            lineNumber: 133,
                            columnNumber: 11,
                          },
                          this
                        ),
                        /*#__PURE__*/ (0,
                        __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Programa$e7e3$o$2f$Next$2e$JS$2f$ultratech$2d$sistemas$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                          "jsxDEV"
                        ])(
                          "div",
                          {
                            children: [
                              /*#__PURE__*/ (0,
                              __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Programa$e7e3$o$2f$Next$2e$JS$2f$ultratech$2d$sistemas$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                "jsxDEV"
                              ])(
                                "label",
                                {
                                  htmlFor: "email",
                                  className: "block text-sm font-medium text-gray-700 mb-2",
                                  children: "Email *",
                                },
                                void 0,
                                false,
                                {
                                  fileName:
                                    "[project]/Desktop/Programação/Next.JS/ultratech-sistemas/src/components/ContactForm.tsx",
                                  lineNumber: 150,
                                  columnNumber: 13,
                                },
                                this
                              ),
                              /*#__PURE__*/ (0,
                              __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Programa$e7e3$o$2f$Next$2e$JS$2f$ultratech$2d$sistemas$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                "jsxDEV"
                              ])(
                                "input",
                                {
                                  type: "email",
                                  id: "email",
                                  name: "email",
                                  value: formData.email,
                                  onChange: handleInputChange,
                                  required: true,
                                  className:
                                    "w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent",
                                  placeholder: "seu@email.com",
                                },
                                void 0,
                                false,
                                {
                                  fileName:
                                    "[project]/Desktop/Programação/Next.JS/ultratech-sistemas/src/components/ContactForm.tsx",
                                  lineNumber: 153,
                                  columnNumber: 13,
                                },
                                this
                              ),
                            ],
                          },
                          void 0,
                          true,
                          {
                            fileName:
                              "[project]/Desktop/Programação/Next.JS/ultratech-sistemas/src/components/ContactForm.tsx",
                            lineNumber: 149,
                            columnNumber: 11,
                          },
                          this
                        ),
                      ],
                    },
                    void 0,
                    true,
                    {
                      fileName:
                        "[project]/Desktop/Programação/Next.JS/ultratech-sistemas/src/components/ContactForm.tsx",
                      lineNumber: 132,
                      columnNumber: 9,
                    },
                    this
                  ),
                  /*#__PURE__*/ (0,
                  __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Programa$e7e3$o$2f$Next$2e$JS$2f$ultratech$2d$sistemas$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                    "jsxDEV"
                  ])(
                    "div",
                    {
                      children: [
                        /*#__PURE__*/ (0,
                        __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Programa$e7e3$o$2f$Next$2e$JS$2f$ultratech$2d$sistemas$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                          "jsxDEV"
                        ])(
                          "label",
                          {
                            htmlFor: "message",
                            className: "block text-sm font-medium text-gray-700 mb-2",
                            children: "Mensagem (opcional)",
                          },
                          void 0,
                          false,
                          {
                            fileName:
                              "[project]/Desktop/Programação/Next.JS/ultratech-sistemas/src/components/ContactForm.tsx",
                            lineNumber: 167,
                            columnNumber: 11,
                          },
                          this
                        ),
                        /*#__PURE__*/ (0,
                        __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Programa$e7e3$o$2f$Next$2e$JS$2f$ultratech$2d$sistemas$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                          "jsxDEV"
                        ])(
                          "textarea",
                          {
                            id: "message",
                            name: "message",
                            value: formData.message,
                            onChange: handleInputChange,
                            rows: 4,
                            className:
                              "w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent",
                            placeholder: "Descreva brevemente sua necessidade ou dúvida...",
                          },
                          void 0,
                          false,
                          {
                            fileName:
                              "[project]/Desktop/Programação/Next.JS/ultratech-sistemas/src/components/ContactForm.tsx",
                            lineNumber: 170,
                            columnNumber: 11,
                          },
                          this
                        ),
                      ],
                    },
                    void 0,
                    true,
                    {
                      fileName:
                        "[project]/Desktop/Programação/Next.JS/ultratech-sistemas/src/components/ContactForm.tsx",
                      lineNumber: 166,
                      columnNumber: 9,
                    },
                    this
                  ),
                  /*#__PURE__*/ (0,
                  __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Programa$e7e3$o$2f$Next$2e$JS$2f$ultratech$2d$sistemas$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                    "jsxDEV"
                  ])(
                    "button",
                    {
                      type: "submit",
                      disabled: isSubmitting,
                      className:
                        "w-full bg-green-600 hover:bg-green-700 disabled:bg-gray-400 text-white font-semibold py-3 px-6 rounded-lg transition-colors inline-flex items-center justify-center gap-2",
                      children: isSubmitting
                        ? /*#__PURE__*/ (0,
                          __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Programa$e7e3$o$2f$Next$2e$JS$2f$ultratech$2d$sistemas$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                            "jsxDEV"
                          ])(
                            __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Programa$e7e3$o$2f$Next$2e$JS$2f$ultratech$2d$sistemas$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                              "Fragment"
                            ],
                            {
                              children: [
                                /*#__PURE__*/ (0,
                                __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Programa$e7e3$o$2f$Next$2e$JS$2f$ultratech$2d$sistemas$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                  "jsxDEV"
                                ])(
                                  "div",
                                  {
                                    className:
                                      "animate-spin rounded-full h-5 w-5 border-b-2 border-white",
                                  },
                                  void 0,
                                  false,
                                  {
                                    fileName:
                                      "[project]/Desktop/Programação/Next.JS/ultratech-sistemas/src/components/ContactForm.tsx",
                                    lineNumber: 188,
                                    columnNumber: 15,
                                  },
                                  this
                                ),
                                "Enviando...",
                              ],
                            },
                            void 0,
                            true
                          )
                        : /*#__PURE__*/ (0,
                          __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Programa$e7e3$o$2f$Next$2e$JS$2f$ultratech$2d$sistemas$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                            "jsxDEV"
                          ])(
                            __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Programa$e7e3$o$2f$Next$2e$JS$2f$ultratech$2d$sistemas$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                              "Fragment"
                            ],
                            {
                              children: "📱 Enviar via WhatsApp",
                            },
                            void 0,
                            false
                          ),
                    },
                    void 0,
                    false,
                    {
                      fileName:
                        "[project]/Desktop/Programação/Next.JS/ultratech-sistemas/src/components/ContactForm.tsx",
                      lineNumber: 181,
                      columnNumber: 9,
                    },
                    this
                  ),
                ],
              },
              void 0,
              true,
              {
                fileName:
                  "[project]/Desktop/Programação/Next.JS/ultratech-sistemas/src/components/ContactForm.tsx",
                lineNumber: 94,
                columnNumber: 7,
              },
              this
            ),
            /*#__PURE__*/ (0,
            __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Programa$e7e3$o$2f$Next$2e$JS$2f$ultratech$2d$sistemas$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
              "jsxDEV"
            ])(
              "div",
              {
                className: "mt-4 text-center text-sm text-gray-500",
                children: /*#__PURE__*/ (0,
                __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Programa$e7e3$o$2f$Next$2e$JS$2f$ultratech$2d$sistemas$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                  "jsxDEV"
                ])(
                  "p",
                  {
                    children: "Os dados serão enviados diretamente para nosso WhatsApp",
                  },
                  void 0,
                  false,
                  {
                    fileName:
                      "[project]/Desktop/Programação/Next.JS/ultratech-sistemas/src/components/ContactForm.tsx",
                    lineNumber: 198,
                    columnNumber: 9,
                  },
                  this
                ),
              },
              void 0,
              false,
              {
                fileName:
                  "[project]/Desktop/Programação/Next.JS/ultratech-sistemas/src/components/ContactForm.tsx",
                lineNumber: 197,
                columnNumber: 7,
              },
              this
            ),
          ],
        },
        void 0,
        true,
        {
          fileName:
            "[project]/Desktop/Programação/Next.JS/ultratech-sistemas/src/components/ContactForm.tsx",
          lineNumber: 84,
          columnNumber: 5,
        },
        this
      );
    }
    _s(ContactForm, "ZbYnsIHtP2BMvOaL+Ct/xAGQSlE=");
    _c = ContactForm;
    var _c;
    __turbopack_context__.k.register(_c, "ContactForm");
    if (typeof globalThis.$RefreshHelpers$ === "object" && globalThis.$RefreshHelpers !== null) {
      __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
    }
  },
  "[project]/Desktop/Programação/Next.JS/ultratech-sistemas/src/components/CTAButtons.tsx [app-client] (ecmascript)",
  (__turbopack_context__) => {
    "use strict";

    __turbopack_context__.s(["default", () => CTAButtons]);
    var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Programa$e7e3$o$2f$Next$2e$JS$2f$ultratech$2d$sistemas$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i(
        "[project]/Desktop/Programação/Next.JS/ultratech-sistemas/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)"
      );
    var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Programa$e7e3$o$2f$Next$2e$JS$2f$ultratech$2d$sistemas$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i(
        "[project]/Desktop/Programação/Next.JS/ultratech-sistemas/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)"
      );
    var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Programa$e7e3$o$2f$Next$2e$JS$2f$ultratech$2d$sistemas$2f$src$2f$components$2f$ContactForm$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i(
        "[project]/Desktop/Programação/Next.JS/ultratech-sistemas/src/components/ContactForm.tsx [app-client] (ecmascript)"
      );
    var _s = __turbopack_context__.k.signature();
    ("use client");
    function CTAButtons(param) {
      let {
        whatsappMessage,
        whatsappNumber = "5554999961487",
        contactText = "📧 Entrar em Contato",
        className = "",
        serviceName,
      } = param;
      _s();
      const [isModalOpen, setIsModalOpen] = (0,
      __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Programa$e7e3$o$2f$Next$2e$JS$2f$ultratech$2d$sistemas$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
        "useState"
      ])(false);
      const whatsappUrl = "https://wa.me/"
        .concat(whatsappNumber, "?text=")
        .concat(encodeURIComponent(whatsappMessage));
      const baseClasses =
        "px-8 py-3 rounded-lg font-semibold transition-colors inline-flex items-center justify-center gap-2";
      const primaryClasses = "bg-green-600 hover:bg-green-700 text-white";
      const secondaryClasses = "bg-white text-blue-600 hover:bg-gray-100";
      const openModal = () => setIsModalOpen(true);
      const closeModal = () => setIsModalOpen(false);
      return /*#__PURE__*/ (0,
      __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Programa$e7e3$o$2f$Next$2e$JS$2f$ultratech$2d$sistemas$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
        "jsxDEV"
      ])(
        __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Programa$e7e3$o$2f$Next$2e$JS$2f$ultratech$2d$sistemas$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
          "Fragment"
        ],
        {
          children: [
            /*#__PURE__*/ (0,
            __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Programa$e7e3$o$2f$Next$2e$JS$2f$ultratech$2d$sistemas$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
              "jsxDEV"
            ])(
              "div",
              {
                className: "flex flex-col sm:flex-row gap-4 justify-center ".concat(className),
                children: [
                  /*#__PURE__*/ (0,
                  __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Programa$e7e3$o$2f$Next$2e$JS$2f$ultratech$2d$sistemas$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                    "jsxDEV"
                  ])(
                    "a",
                    {
                      href: whatsappUrl,
                      target: "_blank",
                      rel: "noopener noreferrer",
                      className: "".concat(baseClasses, " ").concat(primaryClasses),
                      children: "📱 Solicitar Orçamento",
                    },
                    void 0,
                    false,
                    {
                      fileName:
                        "[project]/Desktop/Programação/Next.JS/ultratech-sistemas/src/components/CTAButtons.tsx",
                      lineNumber: 37,
                      columnNumber: 9,
                    },
                    this
                  ),
                  /*#__PURE__*/ (0,
                  __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Programa$e7e3$o$2f$Next$2e$JS$2f$ultratech$2d$sistemas$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                    "jsxDEV"
                  ])(
                    "button",
                    {
                      onClick: openModal,
                      className: "".concat(baseClasses, " ").concat(secondaryClasses),
                      children: contactText,
                    },
                    void 0,
                    false,
                    {
                      fileName:
                        "[project]/Desktop/Programação/Next.JS/ultratech-sistemas/src/components/CTAButtons.tsx",
                      lineNumber: 45,
                      columnNumber: 9,
                    },
                    this
                  ),
                ],
              },
              void 0,
              true,
              {
                fileName:
                  "[project]/Desktop/Programação/Next.JS/ultratech-sistemas/src/components/CTAButtons.tsx",
                lineNumber: 36,
                columnNumber: 7,
              },
              this
            ),
            isModalOpen &&
              /*#__PURE__*/ (0,
              __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Programa$e7e3$o$2f$Next$2e$JS$2f$ultratech$2d$sistemas$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                "jsxDEV"
              ])(
                "div",
                {
                  className:
                    "fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4",
                  children: /*#__PURE__*/ (0,
                  __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Programa$e7e3$o$2f$Next$2e$JS$2f$ultratech$2d$sistemas$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                    "jsxDEV"
                  ])(
                    "div",
                    {
                      className:
                        "bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto",
                      children: /*#__PURE__*/ (0,
                      __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Programa$e7e3$o$2f$Next$2e$JS$2f$ultratech$2d$sistemas$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                        "jsxDEV"
                      ])(
                        "div",
                        {
                          className: "p-6",
                          children: [
                            /*#__PURE__*/ (0,
                            __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Programa$e7e3$o$2f$Next$2e$JS$2f$ultratech$2d$sistemas$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                              "jsxDEV"
                            ])(
                              "div",
                              {
                                className: "flex justify-between items-center mb-4",
                                children: [
                                  /*#__PURE__*/ (0,
                                  __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Programa$e7e3$o$2f$Next$2e$JS$2f$ultratech$2d$sistemas$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                    "jsxDEV"
                                  ])(
                                    "h3",
                                    {
                                      className: "text-2xl font-bold text-gray-800",
                                      children: "Entre em Contato",
                                    },
                                    void 0,
                                    false,
                                    {
                                      fileName:
                                        "[project]/Desktop/Programação/Next.JS/ultratech-sistemas/src/components/CTAButtons.tsx",
                                      lineNumber: 56,
                                      columnNumber: 17,
                                    },
                                    this
                                  ),
                                  /*#__PURE__*/ (0,
                                  __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Programa$e7e3$o$2f$Next$2e$JS$2f$ultratech$2d$sistemas$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                    "jsxDEV"
                                  ])(
                                    "button",
                                    {
                                      onClick: closeModal,
                                      className:
                                        "text-gray-500 hover:text-gray-700 text-2xl font-bold",
                                      children: "×",
                                    },
                                    void 0,
                                    false,
                                    {
                                      fileName:
                                        "[project]/Desktop/Programação/Next.JS/ultratech-sistemas/src/components/CTAButtons.tsx",
                                      lineNumber: 57,
                                      columnNumber: 17,
                                    },
                                    this
                                  ),
                                ],
                              },
                              void 0,
                              true,
                              {
                                fileName:
                                  "[project]/Desktop/Programação/Next.JS/ultratech-sistemas/src/components/CTAButtons.tsx",
                                lineNumber: 55,
                                columnNumber: 15,
                              },
                              this
                            ),
                            /*#__PURE__*/ (0,
                            __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Programa$e7e3$o$2f$Next$2e$JS$2f$ultratech$2d$sistemas$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                              "jsxDEV"
                            ])(
                              __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Programa$e7e3$o$2f$Next$2e$JS$2f$ultratech$2d$sistemas$2f$src$2f$components$2f$ContactForm$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                "default"
                              ],
                              {
                                serviceName: serviceName,
                                onClose: closeModal,
                              },
                              void 0,
                              false,
                              {
                                fileName:
                                  "[project]/Desktop/Programação/Next.JS/ultratech-sistemas/src/components/CTAButtons.tsx",
                                lineNumber: 64,
                                columnNumber: 15,
                              },
                              this
                            ),
                          ],
                        },
                        void 0,
                        true,
                        {
                          fileName:
                            "[project]/Desktop/Programação/Next.JS/ultratech-sistemas/src/components/CTAButtons.tsx",
                          lineNumber: 54,
                          columnNumber: 13,
                        },
                        this
                      ),
                    },
                    void 0,
                    false,
                    {
                      fileName:
                        "[project]/Desktop/Programação/Next.JS/ultratech-sistemas/src/components/CTAButtons.tsx",
                      lineNumber: 53,
                      columnNumber: 11,
                    },
                    this
                  ),
                },
                void 0,
                false,
                {
                  fileName:
                    "[project]/Desktop/Programação/Next.JS/ultratech-sistemas/src/components/CTAButtons.tsx",
                  lineNumber: 52,
                  columnNumber: 9,
                },
                this
              ),
          ],
        },
        void 0,
        true
      );
    }
    _s(CTAButtons, "mLsII5HRP5G63IA/8vjZ5YHXWr8=");
    _c = CTAButtons;
    var _c;
    __turbopack_context__.k.register(_c, "CTAButtons");
    if (typeof globalThis.$RefreshHelpers$ === "object" && globalThis.$RefreshHelpers !== null) {
      __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
    }
  },
]);

//# sourceMappingURL=Desktop_Programa%C3%A7%C3%A3o_Next_JS_ultratech-sistemas_src_components_d679e218._.js.map
