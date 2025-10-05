module.exports = [
  "[project]/Desktop/Programação/Next.JS/ultratech-sistemas/src/components/ContactForm.tsx [app-ssr] (ecmascript)",
  (__turbopack_context__) => {
    "use strict";

    __turbopack_context__.s(["default", () => ContactForm]);
    var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Programa$e7e3$o$2f$Next$2e$JS$2f$ultratech$2d$sistemas$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i(
        "[project]/Desktop/Programação/Next.JS/ultratech-sistemas/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)"
      );
    var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Programa$e7e3$o$2f$Next$2e$JS$2f$ultratech$2d$sistemas$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i(
        "[project]/Desktop/Programação/Next.JS/ultratech-sistemas/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)"
      );
    ("use client");
    function ContactForm({ serviceName, className = "", onClose }) {
      const [formData, setFormData] = (0,
      __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Programa$e7e3$o$2f$Next$2e$JS$2f$ultratech$2d$sistemas$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
        "useState"
      ])({
        name: "",
        clientType: "",
        phone: "",
        email: "",
        message: "",
      });
      const [isSubmitting, setIsSubmitting] = (0,
      __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Programa$e7e3$o$2f$Next$2e$JS$2f$ultratech$2d$sistemas$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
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
        const serviceText = serviceName ? `\n\n*Serviço de interesse:* ${serviceName}` : "";
        const clientTypeText = formData.clientType
          ? `\n*Tipo de cliente:* ${clientTypeLabels[formData.clientType]}`
          : "";
        return `Olá! Gostaria de solicitar informações sobre os serviços da Ultratech Sistemas.

*Dados do contato:*
*Nome:* ${formData.name}
*Telefone:* ${formData.phone}
*Email:* ${formData.email}${clientTypeText}${serviceText}

*Mensagem:* ${formData.message || "Gostaria de mais informações sobre os serviços oferecidos."}`;
      };
      const handleSubmit = (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        const whatsappMessage = generateWhatsAppMessage();
        const whatsappUrl = `https://wa.me/5554999961487?text=${encodeURIComponent(whatsappMessage)}`;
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
      __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Programa$e7e3$o$2f$Next$2e$JS$2f$ultratech$2d$sistemas$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
        "jsxDEV"
      ])(
        "div",
        {
          className: `bg-white rounded-xl p-8 shadow-lg ${className}`,
          children: [
            !onClose &&
              /*#__PURE__*/ (0,
              __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Programa$e7e3$o$2f$Next$2e$JS$2f$ultratech$2d$sistemas$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
                "jsxDEV"
              ])(
                "div",
                {
                  className: "text-center mb-6",
                  children: [
                    /*#__PURE__*/ (0,
                    __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Programa$e7e3$o$2f$Next$2e$JS$2f$ultratech$2d$sistemas$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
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
                    __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Programa$e7e3$o$2f$Next$2e$JS$2f$ultratech$2d$sistemas$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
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
            __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Programa$e7e3$o$2f$Next$2e$JS$2f$ultratech$2d$sistemas$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
              "jsxDEV"
            ])(
              "form",
              {
                onSubmit: handleSubmit,
                className: "space-y-6",
                children: [
                  /*#__PURE__*/ (0,
                  __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Programa$e7e3$o$2f$Next$2e$JS$2f$ultratech$2d$sistemas$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
                    "jsxDEV"
                  ])(
                    "div",
                    {
                      className: "grid md:grid-cols-2 gap-4",
                      children: [
                        /*#__PURE__*/ (0,
                        __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Programa$e7e3$o$2f$Next$2e$JS$2f$ultratech$2d$sistemas$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
                          "jsxDEV"
                        ])(
                          "div",
                          {
                            children: [
                              /*#__PURE__*/ (0,
                              __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Programa$e7e3$o$2f$Next$2e$JS$2f$ultratech$2d$sistemas$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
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
                              __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Programa$e7e3$o$2f$Next$2e$JS$2f$ultratech$2d$sistemas$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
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
                        __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Programa$e7e3$o$2f$Next$2e$JS$2f$ultratech$2d$sistemas$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
                          "jsxDEV"
                        ])(
                          "div",
                          {
                            children: [
                              /*#__PURE__*/ (0,
                              __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Programa$e7e3$o$2f$Next$2e$JS$2f$ultratech$2d$sistemas$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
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
                              __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Programa$e7e3$o$2f$Next$2e$JS$2f$ultratech$2d$sistemas$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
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
                                    __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Programa$e7e3$o$2f$Next$2e$JS$2f$ultratech$2d$sistemas$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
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
                                    __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Programa$e7e3$o$2f$Next$2e$JS$2f$ultratech$2d$sistemas$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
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
                                    __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Programa$e7e3$o$2f$Next$2e$JS$2f$ultratech$2d$sistemas$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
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
                                    __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Programa$e7e3$o$2f$Next$2e$JS$2f$ultratech$2d$sistemas$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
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
                  __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Programa$e7e3$o$2f$Next$2e$JS$2f$ultratech$2d$sistemas$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
                    "jsxDEV"
                  ])(
                    "div",
                    {
                      className: "grid md:grid-cols-2 gap-4",
                      children: [
                        /*#__PURE__*/ (0,
                        __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Programa$e7e3$o$2f$Next$2e$JS$2f$ultratech$2d$sistemas$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
                          "jsxDEV"
                        ])(
                          "div",
                          {
                            children: [
                              /*#__PURE__*/ (0,
                              __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Programa$e7e3$o$2f$Next$2e$JS$2f$ultratech$2d$sistemas$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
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
                              __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Programa$e7e3$o$2f$Next$2e$JS$2f$ultratech$2d$sistemas$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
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
                        __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Programa$e7e3$o$2f$Next$2e$JS$2f$ultratech$2d$sistemas$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
                          "jsxDEV"
                        ])(
                          "div",
                          {
                            children: [
                              /*#__PURE__*/ (0,
                              __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Programa$e7e3$o$2f$Next$2e$JS$2f$ultratech$2d$sistemas$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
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
                              __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Programa$e7e3$o$2f$Next$2e$JS$2f$ultratech$2d$sistemas$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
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
                  __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Programa$e7e3$o$2f$Next$2e$JS$2f$ultratech$2d$sistemas$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
                    "jsxDEV"
                  ])(
                    "div",
                    {
                      children: [
                        /*#__PURE__*/ (0,
                        __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Programa$e7e3$o$2f$Next$2e$JS$2f$ultratech$2d$sistemas$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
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
                        __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Programa$e7e3$o$2f$Next$2e$JS$2f$ultratech$2d$sistemas$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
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
                  __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Programa$e7e3$o$2f$Next$2e$JS$2f$ultratech$2d$sistemas$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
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
                          __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Programa$e7e3$o$2f$Next$2e$JS$2f$ultratech$2d$sistemas$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
                            "jsxDEV"
                          ])(
                            __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Programa$e7e3$o$2f$Next$2e$JS$2f$ultratech$2d$sistemas$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
                              "Fragment"
                            ],
                            {
                              children: [
                                /*#__PURE__*/ (0,
                                __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Programa$e7e3$o$2f$Next$2e$JS$2f$ultratech$2d$sistemas$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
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
                          __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Programa$e7e3$o$2f$Next$2e$JS$2f$ultratech$2d$sistemas$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
                            "jsxDEV"
                          ])(
                            __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Programa$e7e3$o$2f$Next$2e$JS$2f$ultratech$2d$sistemas$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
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
            __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Programa$e7e3$o$2f$Next$2e$JS$2f$ultratech$2d$sistemas$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
              "jsxDEV"
            ])(
              "div",
              {
                className: "mt-4 text-center text-sm text-gray-500",
                children: /*#__PURE__*/ (0,
                __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Programa$e7e3$o$2f$Next$2e$JS$2f$ultratech$2d$sistemas$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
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
  },
  "[project]/Desktop/Programação/Next.JS/ultratech-sistemas/src/components/CTAButtons.tsx [app-ssr] (ecmascript)",
  (__turbopack_context__) => {
    "use strict";

    __turbopack_context__.s(["default", () => CTAButtons]);
    var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Programa$e7e3$o$2f$Next$2e$JS$2f$ultratech$2d$sistemas$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i(
        "[project]/Desktop/Programação/Next.JS/ultratech-sistemas/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)"
      );
    var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Programa$e7e3$o$2f$Next$2e$JS$2f$ultratech$2d$sistemas$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i(
        "[project]/Desktop/Programação/Next.JS/ultratech-sistemas/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)"
      );
    var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Programa$e7e3$o$2f$Next$2e$JS$2f$ultratech$2d$sistemas$2f$src$2f$components$2f$ContactForm$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i(
        "[project]/Desktop/Programação/Next.JS/ultratech-sistemas/src/components/ContactForm.tsx [app-ssr] (ecmascript)"
      );
    ("use client");
    function CTAButtons({
      whatsappMessage,
      whatsappNumber = "5554999961487",
      contactText = "📧 Entrar em Contato",
      className = "",
      serviceName,
    }) {
      const [isModalOpen, setIsModalOpen] = (0,
      __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Programa$e7e3$o$2f$Next$2e$JS$2f$ultratech$2d$sistemas$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
        "useState"
      ])(false);
      const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;
      const baseClasses =
        "px-8 py-3 rounded-lg font-semibold transition-colors inline-flex items-center justify-center gap-2";
      const primaryClasses = "bg-green-600 hover:bg-green-700 text-white";
      const secondaryClasses = "bg-white text-blue-600 hover:bg-gray-100";
      const openModal = () => setIsModalOpen(true);
      const closeModal = () => setIsModalOpen(false);
      return /*#__PURE__*/ (0,
      __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Programa$e7e3$o$2f$Next$2e$JS$2f$ultratech$2d$sistemas$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
        "jsxDEV"
      ])(
        __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Programa$e7e3$o$2f$Next$2e$JS$2f$ultratech$2d$sistemas$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
          "Fragment"
        ],
        {
          children: [
            /*#__PURE__*/ (0,
            __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Programa$e7e3$o$2f$Next$2e$JS$2f$ultratech$2d$sistemas$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
              "jsxDEV"
            ])(
              "div",
              {
                className: `flex flex-col sm:flex-row gap-4 justify-center ${className}`,
                children: [
                  /*#__PURE__*/ (0,
                  __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Programa$e7e3$o$2f$Next$2e$JS$2f$ultratech$2d$sistemas$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
                    "jsxDEV"
                  ])(
                    "a",
                    {
                      href: whatsappUrl,
                      target: "_blank",
                      rel: "noopener noreferrer",
                      className: `${baseClasses} ${primaryClasses}`,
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
                  __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Programa$e7e3$o$2f$Next$2e$JS$2f$ultratech$2d$sistemas$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
                    "jsxDEV"
                  ])(
                    "button",
                    {
                      onClick: openModal,
                      className: `${baseClasses} ${secondaryClasses}`,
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
              __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Programa$e7e3$o$2f$Next$2e$JS$2f$ultratech$2d$sistemas$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
                "jsxDEV"
              ])(
                "div",
                {
                  className:
                    "fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4",
                  children: /*#__PURE__*/ (0,
                  __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Programa$e7e3$o$2f$Next$2e$JS$2f$ultratech$2d$sistemas$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
                    "jsxDEV"
                  ])(
                    "div",
                    {
                      className:
                        "bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto",
                      children: /*#__PURE__*/ (0,
                      __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Programa$e7e3$o$2f$Next$2e$JS$2f$ultratech$2d$sistemas$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
                        "jsxDEV"
                      ])(
                        "div",
                        {
                          className: "p-6",
                          children: [
                            /*#__PURE__*/ (0,
                            __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Programa$e7e3$o$2f$Next$2e$JS$2f$ultratech$2d$sistemas$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
                              "jsxDEV"
                            ])(
                              "div",
                              {
                                className: "flex justify-between items-center mb-4",
                                children: [
                                  /*#__PURE__*/ (0,
                                  __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Programa$e7e3$o$2f$Next$2e$JS$2f$ultratech$2d$sistemas$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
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
                                  __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Programa$e7e3$o$2f$Next$2e$JS$2f$ultratech$2d$sistemas$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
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
                            __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Programa$e7e3$o$2f$Next$2e$JS$2f$ultratech$2d$sistemas$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
                              "jsxDEV"
                            ])(
                              __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Programa$e7e3$o$2f$Next$2e$JS$2f$ultratech$2d$sistemas$2f$src$2f$components$2f$ContactForm$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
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
  },
  "[project]/Desktop/Programação/Next.JS/ultratech-sistemas/src/lib/structured-data.ts [app-ssr] (ecmascript)",
  (__turbopack_context__) => {
    "use strict";

    /**
     * Utilitários para dados estruturados (JSON-LD) da Ultratech Sistemas
     * Implementa schemas do Schema.org para melhor SEO e rich snippets
     */ __turbopack_context__.s([
      "breadcrumbMap",
      () => breadcrumbMap,
      "companyData",
      () => companyData,
      "coursesData",
      () => coursesData,
      "faqData",
      () => faqData,
      "generateArticleSchema",
      () => generateArticleSchema,
      "generateBreadcrumbSchema",
      () => generateBreadcrumbSchema,
      "generateCourseSchema",
      () => generateCourseSchema,
      "generateDynamicBreadcrumbSchema",
      () => generateDynamicBreadcrumbSchema,
      "generateFAQSchema",
      () => generateFAQSchema,
      "generateLocalBusinessSchema",
      () => generateLocalBusinessSchema,
      "generateOrganizationSchema",
      () => generateOrganizationSchema,
      "generatePlanSchema",
      () => generatePlanSchema,
      "generateServiceSchema",
      () => generateServiceSchema,
      "generateSoftwareApplicationSchema",
      () => generateSoftwareApplicationSchema,
      "generateWebSiteSchema",
      () => generateWebSiteSchema,
      "localBusinessData",
      () => localBusinessData,
      "plansData",
      () => plansData,
      "servicesData",
      () => servicesData,
    ]);
    const companyData = {
      name: "Ultratech Sistemas Projetos e Tecnologia Ltda.",
      url: "https://ultratechsistemas.com.br",
      logo: "https://ultratechsistemas.com.br/icon.png",
      description:
        "Empresa de engenharia especializada em projetos de energia solar e elétrica para integradores e empresas do setor energético.",
      telephone: "+55-54-99996-1487",
      email: "ultratechsistemas@gmail.com",
      address: {
        streetAddress: "Rua Henrique Leonardi, 645",
        addressLocality: "Caxias do Sul",
        addressRegion: "RS",
        postalCode: "95084-020",
        addressCountry: "BR",
      },
      sameAs: [
        "https://www.facebook.com/ultratechsistemas",
        "https://www.instagram.com/ultratech_projetos",
      ],
    };
    const localBusinessData = {
      ...companyData,
      geo: {
        latitude: -29.167,
        longitude: -51.179,
      },
      priceRange: "$$",
      openingHours: "Mo-Fr 09:00-18:00",
      foundingDate: "2019",
      numberOfEmployees: "5-10",
      areaServed: "Rio Grande do Sul e Santa Catarina",
    };
    const servicesData = [
      {
        serviceType: "Laudo e Inspeção de SPDA",
        provider: "Ultratech Sistemas",
        areaServed: "Rio Grande do Sul e Santa Catarina",
        description:
          "Serviço especializado de inspeção e elaboração de Laudo de SPDA conforme NBR 5419, com emissão de ART.",
        url: "https://ultratechsistemas.com.br/#servicos",
      },
      {
        serviceType: "Projetos de Energia Solar Fotovoltaica",
        provider: "Ultratech Sistemas",
        areaServed: "Rio Grande do Sul e Santa Catarina",
        description:
          "Projetos completos de sistemas fotovoltaicos com ART, homologação junto às concessionárias e consultoria técnica especializada.",
        url: "https://ultratechsistemas.com.br/#servicos",
      },
      {
        serviceType: "Engenharia Elétrica Industrial",
        provider: "Ultratech Sistemas",
        areaServed: "Rio Grande do Sul e Santa Catarina",
        description:
          "Projetos elétricos industriais e prediais com foco em eficiência energética e conformidade normativa.",
        url: "https://ultratechsistemas.com.br/#servicos",
      },
      {
        serviceType: "Termografia Elétrica",
        provider: "Ultratech Sistemas",
        areaServed: "Rio Grande do Sul e Santa Catarina",
        description:
          "Inspeção termográfica de equipamentos elétricos para identificação de pontos de aquecimento e falhas.",
        url: "https://ultratechsistemas.com.br/#servicos",
      },
      {
        serviceType: "Consultoria Técnica",
        provider: "Ultratech Sistemas",
        areaServed: "Rio Grande do Sul e Santa Catarina",
        description:
          "Consultoria especializada em energia solar e elétrica para integradores e empresas do setor energético.",
        url: "https://ultratechsistemas.com.br/#servicos",
      },
    ];
    const coursesData = [
      {
        name: "Treinamento de Vendas de Energia Solar na Prática",
        description:
          "Aprenda as técnicas mais eficazes para vender energia solar com sucesso. Curso prático com estratégias comprovadas para aumentar suas vendas.",
        image: "https://ultratechsistemas.com.br/images/solEnergia.webp",
        price: "497.00",
        priceCurrency: "BRL",
        availability: "https://schema.org/InStock",
        url: "https://ultratechsistemas.com.br/cursos/vendas-energia-solar",
        ratingValue: "4.9",
        reviewCount: "112",
        installmentCount: 12,
        installmentValue: "49.70",
        priceValidUntil: "2025-12-31",
        enrollmentUrl: "https://pay.hotmart.com/vendas-energia-solar",
        courseType: "Online",
        duration: "40 horas",
        level: "Intermediário",
        language: "Português",
        certificate: true,
        instructor: "Ultratech Sistemas",
      },
      {
        name: "Descomplicando Energia Solar",
        description:
          "Curso completo para entender e implementar projetos de energia solar. Do básico ao avançado, com foco prático e aplicação real.",
        image: "https://ultratechsistemas.com.br/images/solEnergia.webp",
        price: "297.00",
        priceCurrency: "BRL",
        availability: "https://schema.org/InStock",
        url: "https://ultratechsistemas.com.br/cursos/descomplicando-energia-solar",
        ratingValue: "4.8",
        reviewCount: "89",
        installmentCount: 12,
        installmentValue: "30.72",
        priceValidUntil: "2025-12-31",
        enrollmentUrl: "https://pay.hotmart.com/descomplicando-energia-solar",
        courseType: "Online",
        duration: "30 horas",
        level: "Iniciante",
        language: "Português",
        certificate: true,
        instructor: "Ultratech Sistemas",
      },
      {
        name: "Como Lucrar com Laudo de Engenharia Elétrica",
        description:
          "Aprenda a elaborar laudos técnicos de engenharia elétrica e transforme esse conhecimento em uma fonte de renda lucrativa.",
        image: "https://ultratechsistemas.com.br/images/aterramento.webp",
        price: "49.90",
        priceCurrency: "BRL",
        availability: "https://schema.org/InStock",
        url: "https://ultratechsistemas.com.br/cursos/laudo-engenharia-eletrica",
        ratingValue: "4.7",
        reviewCount: "67",
        installmentCount: 7,
        installmentValue: "8.16",
        priceValidUntil: "2025-12-31",
        enrollmentUrl: "https://pay.hotmart.com/laudo-engenharia-eletrica",
        courseType: "Online",
        duration: "20 horas",
        level: "Avançado",
        language: "Português",
        certificate: true,
        instructor: "Ultratech Sistemas",
      },
      {
        name: "Curso de Energia Solar Fotovoltaica – Instalação e Projeto",
        description:
          "Formação prática com módulos de dimensionamento, ART e homologação. Curso completo para profissionais do setor.",
        image: "https://ultratechsistemas.com.br/images/solEnergia.webp",
        price: "1497.00",
        priceCurrency: "BRL",
        availability: "https://schema.org/InStock",
        url: "https://ultratechsistemas.com.br/cursos/energia-solar-fotovoltaica",
        ratingValue: "4.9",
        reviewCount: "156",
        installmentCount: 12,
        installmentValue: "149.70",
        priceValidUntil: "2025-12-31",
        enrollmentUrl: "https://pay.hotmart.com/energia-solar-fotovoltaica",
        courseType: "Presencial + Online",
        duration: "60 horas",
        level: "Intermediário",
        language: "Português",
        certificate: true,
        instructor: "Ultratech Sistemas",
      },
      {
        name: "Curso de Engenharia Elétrica Industrial",
        description:
          "Capacitação em projetos elétricos industriais com foco em eficiência energética e conformidade normativa.",
        image: "https://ultratechsistemas.com.br/images/industrial.webp",
        price: "1297.00",
        priceCurrency: "BRL",
        availability: "https://schema.org/InStock",
        url: "https://ultratechsistemas.com.br/cursos/engenharia-eletrica-industrial",
        ratingValue: "4.8",
        reviewCount: "89",
        installmentCount: 12,
        installmentValue: "129.70",
        priceValidUntil: "2025-12-31",
        enrollmentUrl: "https://pay.hotmart.com/engenharia-eletrica-industrial",
        courseType: "Online",
        duration: "45 horas",
        level: "Avançado",
        language: "Português",
        certificate: true,
        instructor: "Ultratech Sistemas",
      },
      {
        name: "Curso de SPDA e Aterramento",
        description:
          "Treinamento especializado em sistemas de proteção contra descargas atmosféricas e aterramento elétrico.",
        image: "https://ultratechsistemas.com.br/images/aterramento.webp",
        price: "997.00",
        priceCurrency: "BRL",
        availability: "https://schema.org/InStock",
        url: "https://ultratechsistemas.com.br/cursos/spda-aterramento",
        ratingValue: "4.7",
        reviewCount: "67",
        installmentCount: 12,
        installmentValue: "99.70",
        priceValidUntil: "2025-12-31",
        enrollmentUrl: "https://pay.hotmart.com/spda-aterramento",
        courseType: "Online",
        duration: "35 horas",
        level: "Intermediário",
        language: "Português",
        certificate: true,
        instructor: "Ultratech Sistemas",
      },
    ];
    const faqData = [
      {
        question: "Quanto tempo demora a homologação de um sistema solar?",
        answer:
          "O prazo médio é de 30 a 45 dias, dependendo da concessionária de energia. Com nossa consultoria especializada, conseguimos acelerar este processo.",
      },
      {
        question: "O laudo SPDA precisa de ART?",
        answer:
          "Sim, todo laudo de SPDA deve ser acompanhado de ART assinada por engenheiro eletricista habilitado no CREA.",
      },
      {
        question: "Vocês atendem outras regiões além do RS e SC?",
        answer:
          "Sim, atendemos todo o Brasil através de consultoria remota e deslocamento quando necessário.",
      },
      {
        question: "Qual a garantia dos projetos elaborados?",
        answer:
          "Oferecemos garantia de 12 meses para todos os projetos, com suporte técnico especializado durante todo o período.",
      },
      {
        question: "Os cursos emitem certificado válido?",
        answer:
          "Sim, todos os nossos cursos emitem certificado válido e reconhecido pelo mercado, com carga horária adequada para cada modalidade.",
      },
      {
        question: "Como funciona o suporte pós-curso?",
        answer:
          "Oferecemos 6 meses de suporte gratuito via WhatsApp e email, além de acesso ao grupo exclusivo de alunos no Telegram.",
      },
      {
        question: "Qual a diferença entre os planos Ultra, Power e UltraPower?",
        answer:
          "O plano Ultra é ideal para iniciantes com 2 projetos/mês. O Power é o mais vendido com 5 projetos/mês e SLA de 72h. O UltraPower oferece 12 projetos/mês com engenheiro dedicado e SLA de 24-48h.",
      },
      {
        question: "Posso cancelar meu plano a qualquer momento?",
        answer:
          "Sim, não há fidelidade. O cancelamento pode ser feito com aviso prévio de 30 dias, sem multas ou taxas adicionais.",
      },
      {
        question: "Como funciona o rollover de projetos?",
        answer:
          "Até 50% da franquia mensal pode ser acumulada por 30 dias, permitindo maior flexibilidade no uso dos projetos incluídos no plano.",
      },
      {
        question: "Qual o custo de projetos excedentes?",
        answer:
          "Projetos excedentes custam R$ 449 (Ultra), R$ 399 (Power) ou R$ 349 (UltraPower) cada, com desconto progressivo conforme o plano escolhido.",
      },
    ];
    const plansData = [
      {
        name: "Plano Ultra",
        description:
          "Ideal para iniciantes e baixo volume de projetos. Inclui 2 projetos por mês com SLA de até 5 dias úteis.",
        price: "690.00",
        priceCurrency: "BRL",
        billingIncrement: "P1M",
        url: "https://ultratechsistemas.com.br/#planos",
        features: [
          "2 projetos/mês incluídos (≤ 7,5 kW)",
          "Excedente: R$ 449 cada",
          "SLA: até 5 dias úteis",
          "1 revisão por projeto",
          "Suporte: horário comercial",
        ],
        category: "Projetos de Energia Solar",
        availability: "https://schema.org/InStock",
      },
      {
        name: "Plano Power",
        description:
          "Mais vendido! Para parceiros com fluxo constante. Inclui 5 projetos por mês com SLA de 72h e suporte prioritário.",
        price: "1990.00",
        priceCurrency: "BRL",
        billingIncrement: "P1M",
        url: "https://ultratechsistemas.com.br/#planos",
        features: [
          "5 projetos/mês incluídos (≤ 7,5 kW)",
          "Excedente: R$ 399 cada",
          "SLA: até 72h úteis",
          "2 revisões por projeto",
          "Suporte prioritário + painel",
        ],
        category: "Projetos de Energia Solar",
        availability: "https://schema.org/InStock",
      },
      {
        name: "Plano UltraPower",
        description:
          "Para alto volume e urgência. Inclui 12 projetos por mês com engenheiro dedicado e SLA de 24-48h.",
        price: "4990.00",
        priceCurrency: "BRL",
        billingIncrement: "P1M",
        url: "https://ultratechsistemas.com.br/#planos",
        features: [
          "12 projetos/mês incluídos (≤ 7,5 kW)",
          "Excedente: R$ 349 cada",
          "SLA: 24-48h úteis",
          "Revisões ilimitadas",
          "Engenheiro dedicado",
        ],
        category: "Projetos de Energia Solar",
        availability: "https://schema.org/InStock",
      },
    ];
    function generateOrganizationSchema(data = companyData) {
      return {
        "@context": "https://schema.org",
        "@type": "Organization",
        name: data.name,
        url: data.url,
        logo: data.logo,
        description: data.description,
        address: {
          "@type": "PostalAddress",
          streetAddress: data.address.streetAddress,
          addressLocality: data.address.addressLocality,
          addressRegion: data.address.addressRegion,
          postalCode: data.address.postalCode,
          addressCountry: data.address.addressCountry,
        },
        contactPoint: {
          "@type": "ContactPoint",
          telephone: data.telephone,
          email: data.email,
          contactType: "customer service",
          areaServed: "BR",
          availableLanguage: ["Portuguese", "English"],
        },
        sameAs: data.sameAs,
      };
    }
    function generateLocalBusinessSchema(data = localBusinessData) {
      return {
        "@context": "https://schema.org",
        "@type": "LocalBusiness",
        name: data.name,
        image: data.logo,
        "@id": data.url,
        url: data.url,
        telephone: data.telephone,
        email: data.email,
        priceRange: data.priceRange,
        address: {
          "@type": "PostalAddress",
          streetAddress: data.address.streetAddress,
          addressLocality: data.address.addressLocality,
          addressRegion: data.address.addressRegion,
          postalCode: data.address.postalCode,
          addressCountry: data.address.addressCountry,
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: data.geo.latitude,
          longitude: data.geo.longitude,
        },
        openingHours: data.openingHours,
        foundingDate: data.foundingDate,
        numberOfEmployees: data.numberOfEmployees,
        areaServed: data.areaServed,
        sameAs: data.sameAs,
      };
    }
    function generateServiceSchema(service) {
      return {
        "@context": "https://schema.org",
        "@type": "Service",
        serviceType: service.serviceType,
        provider: {
          "@type": "Organization",
          name: service.provider,
        },
        areaServed: {
          "@type": "Place",
          name: service.areaServed,
        },
        description: service.description,
        url: service.url,
      };
    }
    function generateCourseSchema(course) {
      const schema = {
        "@context": "https://schema.org",
        "@type": "Course",
        name: course.name,
        description: course.description,
        image: course.image,
        provider: {
          "@type": "Organization",
          name: "Ultratech Sistemas",
          sameAs: "https://ultratechsistemas.com.br",
        },
        offers: {
          "@type": "Offer",
          price: course.price,
          priceCurrency: course.priceCurrency,
          priceValidUntil: course.priceValidUntil || "2025-12-31",
          availability: course.availability,
          url: course.enrollmentUrl || course.url,
          itemOffered: {
            "@type": "Service",
            name: `Acesso ao curso – ${course.name}`,
          },
        },
      };
      // Adicionar informações adicionais do curso
      if (course.courseType) {
        schema.courseMode = course.courseType;
      }
      if (course.duration) {
        schema.timeRequired = course.duration;
      }
      if (course.level) {
        schema.educationalLevel = course.level;
      }
      if (course.language) {
        schema.inLanguage = course.language;
      }
      if (course.certificate) {
        schema.hasCourseInstance = {
          "@type": "CourseInstance",
          courseMode: course.courseType || "Online",
          instructor: {
            "@type": "Person",
            name: course.instructor || "Ultratech Sistemas",
          },
        };
      }
      if (course.ratingValue && course.reviewCount) {
        schema.aggregateRating = {
          "@type": "AggregateRating",
          ratingValue: course.ratingValue,
          reviewCount: course.reviewCount,
        };
      }
      return schema;
    }
    function generateArticleSchema(article) {
      return {
        "@context": "https://schema.org",
        "@type": "Article",
        headline: article.headline,
        description: article.description,
        image: article.image,
        author: {
          "@type": "Person",
          name: article.author,
        },
        publisher: {
          "@type": "Organization",
          name: "Ultratech Sistemas",
          logo: {
            "@type": "ImageObject",
            url: companyData.logo,
          },
        },
        datePublished: article.datePublished,
        dateModified: article.dateModified,
        url: article.url,
      };
    }
    function generateFAQSchema(faqs) {
      return {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      };
    }
    function generateWebSiteSchema() {
      return {
        "@context": "https://schema.org",
        "@type": "WebSite",
        "@id": "https://ultratechsistemas.com.br/#website",
        url: "https://ultratechsistemas.com.br",
        name: "Ultratech Sistemas - Energia Solar e Engenharia Elétrica",
        description:
          "Site oficial da Ultratech Sistemas - Engenharia especializada em projetos de energia solar e elétrica",
        publisher: {
          "@id": "https://ultratechsistemas.com.br/#organization",
        },
        potentialAction: {
          "@type": "SearchAction",
          target: {
            "@type": "EntryPoint",
            urlTemplate: "https://ultratechsistemas.com.br/?s={search_term_string}",
          },
          "query-input": "required name=search_term_string",
        },
        inLanguage: "pt-BR",
      };
    }
    function generateBreadcrumbSchema(items) {
      return {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: items.map((item, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: item.name,
          item: item.url,
        })),
      };
    }
    const breadcrumbMap = {
      // Página principal
      "/": [
        {
          name: "Home",
          url: "https://ultratechsistemas.com.br/",
        },
      ],
      // Serviços
      "/servicos": [
        {
          name: "Home",
          url: "https://ultratechsistemas.com.br/",
        },
        {
          name: "Serviços",
          url: "https://ultratechsistemas.com.br/servicos",
        },
      ],
      // Serviços específicos
      "/servicos/aterramento": [
        {
          name: "Home",
          url: "https://ultratechsistemas.com.br/",
        },
        {
          name: "Serviços",
          url: "https://ultratechsistemas.com.br/servicos",
        },
        {
          name: "Aterramento",
          url: "https://ultratechsistemas.com.br/servicos/aterramento",
        },
      ],
      "/servicos/laudos-engenharia-eletrica": [
        {
          name: "Home",
          url: "https://ultratechsistemas.com.br/",
        },
        {
          name: "Serviços",
          url: "https://ultratechsistemas.com.br/servicos",
        },
        {
          name: "Laudos de Engenharia Elétrica",
          url: "https://ultratechsistemas.com.br/servicos/laudos-engenharia-eletrica",
        },
      ],
      "/servicos/projetos-eletricos-industriais": [
        {
          name: "Home",
          url: "https://ultratechsistemas.com.br/",
        },
        {
          name: "Serviços",
          url: "https://ultratechsistemas.com.br/servicos",
        },
        {
          name: "Projetos Elétricos Industriais",
          url: "https://ultratechsistemas.com.br/servicos/projetos-eletricos-industriais",
        },
      ],
      "/servicos/projetos-fotovoltaicos": [
        {
          name: "Home",
          url: "https://ultratechsistemas.com.br/",
        },
        {
          name: "Serviços",
          url: "https://ultratechsistemas.com.br/servicos",
        },
        {
          name: "Projetos Fotovoltaicos",
          url: "https://ultratechsistemas.com.br/servicos/projetos-fotovoltaicos",
        },
      ],
      "/servicos/spda-aterramento": [
        {
          name: "Home",
          url: "https://ultratechsistemas.com.br/",
        },
        {
          name: "Serviços",
          url: "https://ultratechsistemas.com.br/servicos",
        },
        {
          name: "SPDA e Aterramento",
          url: "https://ultratechsistemas.com.br/servicos/spda-aterramento",
        },
      ],
      "/servicos/termografia-eletrica": [
        {
          name: "Home",
          url: "https://ultratechsistemas.com.br/",
        },
        {
          name: "Serviços",
          url: "https://ultratechsistemas.com.br/servicos",
        },
        {
          name: "Termografia Elétrica",
          url: "https://ultratechsistemas.com.br/servicos/termografia-eletrica",
        },
      ],
      // Cursos
      "/cursos": [
        {
          name: "Home",
          url: "https://ultratechsistemas.com.br/",
        },
        {
          name: "Cursos",
          url: "https://ultratechsistemas.com.br/cursos",
        },
      ],
      // Cursos específicos
      "/cursos/vendas-energia-solar": [
        {
          name: "Home",
          url: "https://ultratechsistemas.com.br/",
        },
        {
          name: "Cursos",
          url: "https://ultratechsistemas.com.br/cursos",
        },
        {
          name: "Treinamento de Vendas de Energia Solar",
          url: "https://ultratechsistemas.com.br/cursos/vendas-energia-solar",
        },
      ],
      "/cursos/descomplicando-energia-solar": [
        {
          name: "Home",
          url: "https://ultratechsistemas.com.br/",
        },
        {
          name: "Cursos",
          url: "https://ultratechsistemas.com.br/cursos",
        },
        {
          name: "Descomplicando Energia Solar",
          url: "https://ultratechsistemas.com.br/cursos/descomplicando-energia-solar",
        },
      ],
      "/cursos/laudo-engenharia-eletrica": [
        {
          name: "Home",
          url: "https://ultratechsistemas.com.br/",
        },
        {
          name: "Cursos",
          url: "https://ultratechsistemas.com.br/cursos",
        },
        {
          name: "Como Lucrar com Laudo de Engenharia Elétrica",
          url: "https://ultratechsistemas.com.br/cursos/laudo-engenharia-eletrica",
        },
      ],
      "/cursos/energia-solar-fotovoltaica": [
        {
          name: "Home",
          url: "https://ultratechsistemas.com.br/",
        },
        {
          name: "Cursos",
          url: "https://ultratechsistemas.com.br/cursos",
        },
        {
          name: "Curso de Energia Solar Fotovoltaica",
          url: "https://ultratechsistemas.com.br/cursos/energia-solar-fotovoltaica",
        },
      ],
      "/cursos/engenharia-eletrica-industrial": [
        {
          name: "Home",
          url: "https://ultratechsistemas.com.br/",
        },
        {
          name: "Cursos",
          url: "https://ultratechsistemas.com.br/cursos",
        },
        {
          name: "Curso de Engenharia Elétrica Industrial",
          url: "https://ultratechsistemas.com.br/cursos/engenharia-eletrica-industrial",
        },
      ],
      "/cursos/spda-aterramento": [
        {
          name: "Home",
          url: "https://ultratechsistemas.com.br/",
        },
        {
          name: "Cursos",
          url: "https://ultratechsistemas.com.br/cursos",
        },
        {
          name: "Curso de SPDA e Aterramento",
          url: "https://ultratechsistemas.com.br/cursos/spda-aterramento",
        },
      ],
      // Planos
      "/planos": [
        {
          name: "Home",
          url: "https://ultratechsistemas.com.br/",
        },
        {
          name: "Planos",
          url: "https://ultratechsistemas.com.br/planos",
        },
      ],
      // Contato
      "/contato": [
        {
          name: "Home",
          url: "https://ultratechsistemas.com.br/",
        },
        {
          name: "Contato",
          url: "https://ultratechsistemas.com.br/contato",
        },
      ],
      // Sobre
      "/sobre": [
        {
          name: "Home",
          url: "https://ultratechsistemas.com.br/",
        },
        {
          name: "Sobre",
          url: "https://ultratechsistemas.com.br/sobre",
        },
      ],
      // Políticas
      "/politica-privacidade": [
        {
          name: "Home",
          url: "https://ultratechsistemas.com.br/",
        },
        {
          name: "Política de Privacidade",
          url: "https://ultratechsistemas.com.br/politica-privacidade",
        },
      ],
      "/termos-uso": [
        {
          name: "Home",
          url: "https://ultratechsistemas.com.br/",
        },
        {
          name: "Termos de Uso",
          url: "https://ultratechsistemas.com.br/termos-uso",
        },
      ],
      "/configuracoes-cookies": [
        {
          name: "Home",
          url: "https://ultratechsistemas.com.br/",
        },
        {
          name: "Configurações de Cookies",
          url: "https://ultratechsistemas.com.br/configuracoes-cookies",
        },
      ],
    };
    function generateDynamicBreadcrumbSchema(pathname) {
      const breadcrumbItems = breadcrumbMap[pathname] || [
        {
          name: "Home",
          url: "https://ultratechsistemas.com.br/",
        },
      ];
      return generateBreadcrumbSchema(breadcrumbItems);
    }
    function generatePlanSchema(plan) {
      return {
        "@context": "https://schema.org",
        "@type": "Product",
        name: plan.name,
        description: plan.description,
        category: plan.category,
        brand: {
          "@type": "Brand",
          name: "Ultratech Sistemas",
        },
        offers: {
          "@type": "Offer",
          url: plan.url,
          priceCurrency: plan.priceCurrency,
          price: plan.price,
          priceSpecification: {
            "@type": "RecurringPaymentsPriceSpecification",
            price: plan.price,
            priceCurrency: plan.priceCurrency,
            billingIncrement: plan.billingIncrement,
          },
          availability: plan.availability,
          seller: {
            "@type": "Organization",
            name: "Ultratech Sistemas",
          },
        },
        additionalProperty: plan.features.map((feature, index) => ({
          "@type": "PropertyValue",
          name: `Recurso ${index + 1}`,
          value: feature,
        })),
      };
    }
    function generateSoftwareApplicationSchema(plan) {
      return {
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        name: plan.name,
        description: plan.description,
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        offers: {
          "@type": "Offer",
          url: plan.url,
          priceCurrency: plan.priceCurrency,
          price: plan.price,
          priceSpecification: {
            "@type": "RecurringPaymentsPriceSpecification",
            price: plan.price,
            priceCurrency: plan.priceCurrency,
            billingIncrement: plan.billingIncrement,
          },
          availability: plan.availability,
        },
        provider: {
          "@type": "Organization",
          name: "Ultratech Sistemas",
          url: "https://ultratechsistemas.com.br",
        },
        featureList: plan.features,
      };
    }
  },
  "[project]/Desktop/Programação/Next.JS/ultratech-sistemas/src/components/Breadcrumb.tsx [app-ssr] (ecmascript)",
  (__turbopack_context__) => {
    "use strict";

    __turbopack_context__.s(["default", () => Breadcrumb]);
    var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Programa$e7e3$o$2f$Next$2e$JS$2f$ultratech$2d$sistemas$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i(
        "[project]/Desktop/Programação/Next.JS/ultratech-sistemas/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)"
      );
    var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Programa$e7e3$o$2f$Next$2e$JS$2f$ultratech$2d$sistemas$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i(
        "[project]/Desktop/Programação/Next.JS/ultratech-sistemas/node_modules/next/dist/client/app-dir/link.js [app-ssr] (ecmascript)"
      );
    var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Programa$e7e3$o$2f$Next$2e$JS$2f$ultratech$2d$sistemas$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i(
        "[project]/Desktop/Programação/Next.JS/ultratech-sistemas/node_modules/next/navigation.js [app-ssr] (ecmascript)"
      );
    var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Programa$e7e3$o$2f$Next$2e$JS$2f$ultratech$2d$sistemas$2f$src$2f$lib$2f$structured$2d$data$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i(
        "[project]/Desktop/Programação/Next.JS/ultratech-sistemas/src/lib/structured-data.ts [app-ssr] (ecmascript)"
      );
    ("use client");
    function Breadcrumb({ className = "" }) {
      const pathname = (0,
      __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Programa$e7e3$o$2f$Next$2e$JS$2f$ultratech$2d$sistemas$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
        "usePathname"
      ])();
      const breadcrumbItems =
        __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Programa$e7e3$o$2f$Next$2e$JS$2f$ultratech$2d$sistemas$2f$src$2f$lib$2f$structured$2d$data$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
          "breadcrumbMap"
        ][pathname] || [
          {
            name: "Home",
            url: "https://ultratechsistemas.com.br/",
          },
        ];
      if (breadcrumbItems.length <= 1) {
        return null; // Não mostra breadcrumb na página inicial
      }
      return /*#__PURE__*/ (0,
      __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Programa$e7e3$o$2f$Next$2e$JS$2f$ultratech$2d$sistemas$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
        "jsxDEV"
      ])(
        "nav",
        {
          "aria-label": "Breadcrumb",
          className: `flex items-center space-x-2 text-sm text-gray-600 mb-6 ${className}`,
          children: /*#__PURE__*/ (0,
          __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Programa$e7e3$o$2f$Next$2e$JS$2f$ultratech$2d$sistemas$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
            "jsxDEV"
          ])(
            "ol",
            {
              className: "flex items-center space-x-2",
              children: breadcrumbItems.map((item, index) =>
                /*#__PURE__*/ (0,
                __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Programa$e7e3$o$2f$Next$2e$JS$2f$ultratech$2d$sistemas$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
                  "jsxDEV"
                ])(
                  "li",
                  {
                    className: "flex items-center",
                    children: [
                      index > 0 &&
                        /*#__PURE__*/ (0,
                        __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Programa$e7e3$o$2f$Next$2e$JS$2f$ultratech$2d$sistemas$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
                          "jsxDEV"
                        ])(
                          "svg",
                          {
                            className: "w-4 h-4 mx-2 text-gray-400",
                            fill: "currentColor",
                            viewBox: "0 0 20 20",
                            xmlns: "http://www.w3.org/2000/svg",
                            children: /*#__PURE__*/ (0,
                            __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Programa$e7e3$o$2f$Next$2e$JS$2f$ultratech$2d$sistemas$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
                              "jsxDEV"
                            ])(
                              "path",
                              {
                                fillRule: "evenodd",
                                d: "M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z",
                                clipRule: "evenodd",
                              },
                              void 0,
                              false,
                              {
                                fileName:
                                  "[project]/Desktop/Programação/Next.JS/ultratech-sistemas/src/components/Breadcrumb.tsx",
                                lineNumber: 36,
                                columnNumber: 17,
                              },
                              this
                            ),
                          },
                          void 0,
                          false,
                          {
                            fileName:
                              "[project]/Desktop/Programação/Next.JS/ultratech-sistemas/src/components/Breadcrumb.tsx",
                            lineNumber: 30,
                            columnNumber: 15,
                          },
                          this
                        ),
                      index === breadcrumbItems.length - 1
                        ? /*#__PURE__*/ (0,
                          __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Programa$e7e3$o$2f$Next$2e$JS$2f$ultratech$2d$sistemas$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
                            "jsxDEV"
                          ])(
                            "span",
                            {
                              className: "text-gray-900 font-medium",
                              "aria-current": "page",
                              children: item.name,
                            },
                            void 0,
                            false,
                            {
                              fileName:
                                "[project]/Desktop/Programação/Next.JS/ultratech-sistemas/src/components/Breadcrumb.tsx",
                              lineNumber: 44,
                              columnNumber: 15,
                            },
                            this
                          )
                        : /*#__PURE__*/ (0,
                          __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Programa$e7e3$o$2f$Next$2e$JS$2f$ultratech$2d$sistemas$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
                            "jsxDEV"
                          ])(
                            __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Programa$e7e3$o$2f$Next$2e$JS$2f$ultratech$2d$sistemas$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
                              "default"
                            ],
                            {
                              href: item.url.replace("https://ultratechsistemas.com.br", ""),
                              className:
                                "text-gray-600 hover:text-yellow-600 transition-colors duration-200",
                              children: item.name,
                            },
                            void 0,
                            false,
                            {
                              fileName:
                                "[project]/Desktop/Programação/Next.JS/ultratech-sistemas/src/components/Breadcrumb.tsx",
                              lineNumber: 48,
                              columnNumber: 15,
                            },
                            this
                          ),
                    ],
                  },
                  item.url,
                  true,
                  {
                    fileName:
                      "[project]/Desktop/Programação/Next.JS/ultratech-sistemas/src/components/Breadcrumb.tsx",
                    lineNumber: 28,
                    columnNumber: 11,
                  },
                  this
                )
              ),
            },
            void 0,
            false,
            {
              fileName:
                "[project]/Desktop/Programação/Next.JS/ultratech-sistemas/src/components/Breadcrumb.tsx",
              lineNumber: 26,
              columnNumber: 7,
            },
            this
          ),
        },
        void 0,
        false,
        {
          fileName:
            "[project]/Desktop/Programação/Next.JS/ultratech-sistemas/src/components/Breadcrumb.tsx",
          lineNumber: 22,
          columnNumber: 5,
        },
        this
      );
    }
  },
  "[project]/Desktop/Programação/Next.JS/ultratech-sistemas/src/components/BreadcrumbWithSchema.tsx [app-ssr] (ecmascript)",
  (__turbopack_context__) => {
    "use strict";

    __turbopack_context__.s(["default", () => BreadcrumbWithSchema]);
    var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Programa$e7e3$o$2f$Next$2e$JS$2f$ultratech$2d$sistemas$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i(
        "[project]/Desktop/Programação/Next.JS/ultratech-sistemas/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)"
      );
    var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Programa$e7e3$o$2f$Next$2e$JS$2f$ultratech$2d$sistemas$2f$node_modules$2f$next$2f$script$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i(
        "[project]/Desktop/Programação/Next.JS/ultratech-sistemas/node_modules/next/script.js [app-ssr] (ecmascript)"
      );
    var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Programa$e7e3$o$2f$Next$2e$JS$2f$ultratech$2d$sistemas$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i(
        "[project]/Desktop/Programação/Next.JS/ultratech-sistemas/node_modules/next/navigation.js [app-ssr] (ecmascript)"
      );
    var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Programa$e7e3$o$2f$Next$2e$JS$2f$ultratech$2d$sistemas$2f$src$2f$lib$2f$structured$2d$data$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i(
        "[project]/Desktop/Programação/Next.JS/ultratech-sistemas/src/lib/structured-data.ts [app-ssr] (ecmascript)"
      );
    var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Programa$e7e3$o$2f$Next$2e$JS$2f$ultratech$2d$sistemas$2f$src$2f$components$2f$Breadcrumb$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i(
        "[project]/Desktop/Programação/Next.JS/ultratech-sistemas/src/components/Breadcrumb.tsx [app-ssr] (ecmascript)"
      );
    ("use client");
    function BreadcrumbWithSchema({ className = "" }) {
      const pathname = (0,
      __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Programa$e7e3$o$2f$Next$2e$JS$2f$ultratech$2d$sistemas$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
        "usePathname"
      ])();
      const breadcrumbSchema = (0,
      __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Programa$e7e3$o$2f$Next$2e$JS$2f$ultratech$2d$sistemas$2f$src$2f$lib$2f$structured$2d$data$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
        "generateDynamicBreadcrumbSchema"
      ])(pathname);
      return /*#__PURE__*/ (0,
      __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Programa$e7e3$o$2f$Next$2e$JS$2f$ultratech$2d$sistemas$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
        "jsxDEV"
      ])(
        __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Programa$e7e3$o$2f$Next$2e$JS$2f$ultratech$2d$sistemas$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
          "Fragment"
        ],
        {
          children: [
            /*#__PURE__*/ (0,
            __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Programa$e7e3$o$2f$Next$2e$JS$2f$ultratech$2d$sistemas$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
              "jsxDEV"
            ])(
              __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Programa$e7e3$o$2f$Next$2e$JS$2f$ultratech$2d$sistemas$2f$src$2f$components$2f$Breadcrumb$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
                "default"
              ],
              {
                className: className,
              },
              void 0,
              false,
              {
                fileName:
                  "[project]/Desktop/Programação/Next.JS/ultratech-sistemas/src/components/BreadcrumbWithSchema.tsx",
                lineNumber: 19,
                columnNumber: 7,
              },
              this
            ),
            /*#__PURE__*/ (0,
            __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Programa$e7e3$o$2f$Next$2e$JS$2f$ultratech$2d$sistemas$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
              "jsxDEV"
            ])(
              __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Programa$e7e3$o$2f$Next$2e$JS$2f$ultratech$2d$sistemas$2f$node_modules$2f$next$2f$script$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__[
                "default"
              ],
              {
                id: "json-ld-breadcrumb",
                type: "application/ld+json",
                strategy: "afterInteractive",
                dangerouslySetInnerHTML: {
                  __html: JSON.stringify(breadcrumbSchema),
                },
              },
              void 0,
              false,
              {
                fileName:
                  "[project]/Desktop/Programação/Next.JS/ultratech-sistemas/src/components/BreadcrumbWithSchema.tsx",
                lineNumber: 22,
                columnNumber: 7,
              },
              this
            ),
          ],
        },
        void 0,
        true
      );
    }
  },
];

//# sourceMappingURL=Desktop_Programa%C3%A7%C3%A3o_Next_JS_ultratech-sistemas_src_29d6a31e._.js.map
