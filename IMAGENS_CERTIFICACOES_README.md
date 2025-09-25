# Imagens de Certificações - Footer

Este documento especifica as imagens que precisam ser adicionadas ao footer do site para exibir as certificações da empresa.

## 📁 **Localização das Imagens**

As imagens devem ser colocadas na pasta:

```
public/images/
```

## 🏆 **Imagens Necessárias**

### 1. **CREA Logo**

- **Nome do arquivo**: `crea-logo.png`
- **Localização**: `public/images/crea-logo.png`
- **Dimensões recomendadas**: 120x80 pixels (ou proporção similar)
- **Formato**: PNG com fundo transparente
- **Descrição**: Logo do Conselho Regional de Engenharia e Agronomia
- **Alt text**: "CREA - Conselho Regional de Engenharia e Agronomia"
- **Link**: https://www.crea-rs.org.br/

### 2. **CFT Logo**

- **Nome do arquivo**: `cft-logo.png`
- **Localização**: `public/images/cft-logo.png`
- **Dimensões recomendadas**: 120x80 pixels (ou proporção similar)
- **Formato**: PNG com fundo transparente
- **Descrição**: Logo do Conselho Federal de Tecnólogos
- **Alt text**: "CFT - Conselho Federal de Tecnólogos"
- **Link**: https://www.cft.org.br/

## 🎨 **Especificações de Design**

### **Características das Imagens:**

- **Formato**: PNG (preferencialmente com fundo transparente)
- **Qualidade**: Alta resolução para web
- **Otimização**: Comprimidas para web (menos de 50KB cada)
- **Proporção**: Retangular, adequada para logos institucionais
- **Cores**: Manter as cores originais dos logos oficiais

### **Layout no Footer:**

- **Posicionamento**: Centralizadas na seção de certificações
- **Fundo**: Cards brancos com sombra para destaque
- **Espaçamento**: 8 unidades de gap entre as imagens
- **Responsividade**: Empilhadas verticalmente em mobile, lado a lado em desktop
- **Interatividade**: Links clicáveis para os sites oficiais
- **Hover Effect**: Sombra aumenta ao passar o mouse

## 📱 **Responsividade**

### **Mobile (< 640px):**

- Imagens empilhadas verticalmente
- Espaçamento de 2rem entre elas
- Largura máxima de 120px

### **Desktop (≥ 640px):**

- Imagens lado a lado
- Espaçamento de 2rem entre elas
- Largura fixa de 120px cada

## 🔧 **Implementação Técnica**

As imagens são implementadas usando o componente `next/image` do Next.js com as seguintes configurações:

```tsx
<Image
  src="/images/crea-logo.png"
  alt="CREA - Conselho Regional de Engenharia e Agronomia"
  width={120}
  height={80}
  className="object-contain"
  quality={90}
/>
```

## ✅ **Checklist de Implementação**

- [ ] Criar pasta `public/images/` se não existir
- [ ] Adicionar `crea-logo.png` na pasta `public/images/`
- [ ] Adicionar `cft-logo.png` na pasta `public/images/`
- [ ] Verificar se as imagens estão otimizadas para web
- [ ] Testar a exibição em diferentes dispositivos
- [ ] Verificar se os alt texts estão corretos

## 🎯 **Benefícios de SEO**

- **Credibilidade**: Mostra que a empresa possui registros profissionais
- **Confiança**: Transmite profissionalismo e conformidade legal
- **Autoridade**: Demonstra expertise técnica reconhecida
- **Diferenciação**: Diferencia de concorrentes sem registros

## 📝 **Notas Importantes**

1. **Direitos Autorais**: Certifique-se de que as imagens dos logos são de uso livre ou que você possui autorização para uso
2. **Qualidade**: Use imagens de alta qualidade para manter a profissionalidade
3. **Atualização**: Mantenha as imagens atualizadas caso os logos sejam alterados
4. **Acessibilidade**: Os alt texts são importantes para leitores de tela

---

**Desenvolvido para Ultratech Sistemas**  
_Energia Solar e Engenharia Elétrica_
