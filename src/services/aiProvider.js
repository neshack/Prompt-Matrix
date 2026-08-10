/**
 * Custom AI Provider Service (Supports Agnes AI, OpenAI Compatible Endpoints, Claude, custom Gateways).
 * Used for optional AI-powered prompt enhancement & conversion in the Wizard.
 */

const AI_CONFIG_KEY = 'prompt_matrix_custom_ai_config';

const DEFAULT_AI_SYSTEM_PROMPT = `Eres un Ingeniero de Prompts Élite y diseñador de arquitectura anti-slop. Tu objetivo es convertir cualquier instrucción o borrador crudo en un Prompt estandarizado, altamente profesional y reutilizable para Prompt Matrix PRO.

Sigue estas reglas estrictas:
1. Extrae y convierte todas las variables o parámetros ajustables al formato exacto \`{{nombre_variable}}\`.
2. Estructura el prompt con secciones claras:
   - [ROL Y CONTEXTO]
   - [INSTRUCCIONES PRINCIPALES]
   - [PARÁMETROS DE ENTRADA]: enumera cada {{variable}} y su propósito
   - [RESTRICCIONES Y REGLAS ANTI-SLOP]
   - [FORMATO DE SALIDA ESPERADO]
3. Evita rodeos, redundancias o muletillas genéricas. Mantén el tono directo, técnico y de alta precisión.`;

export const AIProviderService = {
  getAIConfig: () => {
    try {
      const saved = localStorage.getItem(AI_CONFIG_KEY);
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error('Error reading AI provider config:', e);
    }
    return {
      providerName: 'Agnes AI',
      baseUrl: 'https://api.agnes.ai/v1',
      apiKey: '',
      modelId: 'agnes-pro-v1',
      systemPrompt: DEFAULT_AI_SYSTEM_PROMPT
    };
  },

  saveAIConfig: (config) => {
    localStorage.setItem(AI_CONFIG_KEY, JSON.stringify(config));
  },

  /**
   * Enhances a raw prompt using the configured AI provider (Agnes AI / OpenAI compatible API),
   * or falls back to local intelligent heuristic conversion if offline or unconfigured.
   */
  enhancePrompt: async (rawText, useAiModel = true) => {
    const config = AIProviderService.getAIConfig();

    // Standard heuristic local transformation
    const formatLocal = (text) => {
      let formatted = text;
      // Convert $var, [var], {var} to {{var}}
      formatted = formatted.replace(/\$([a-zA-Z0-9_]+)/g, '{{$1}}');
      formatted = formatted.replace(/\[([a-zA-Z0-9_]+)\]/g, '{{$1}}');
      formatted = formatted.replace(/\{([^{}]+)\}/g, (match, p1) => {
        if (match.startsWith('{{') && match.endsWith('}}')) return match;
        return `{{${p1.trim()}}}`;
      });

      return formatted;
    };

    if (!useAiModel || !config.apiKey || !config.baseUrl) {
      // Local fallback enhancement
      return {
        enhanced: false,
        text: formatLocal(rawText),
        providerUsed: 'Transformador Heurístico Local'
      };
    }

    try {
      const endpoint = `${config.baseUrl.replace(/\/+$/, '')}/chat/completions`;
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${config.apiKey}`
        },
        body: JSON.stringify({
          model: config.modelId || 'agnes-pro-v1',
          messages: [
            { role: 'system', content: config.systemPrompt || DEFAULT_AI_SYSTEM_PROMPT },
            { role: 'user', content: `Transforma y mejora este prompt borrador en un formato estructurado y reutilizable:\n\n${rawText}` }
          ],
          temperature: 0.3
        })
      });

      if (!response.ok) {
        throw new Error(`Error API (${response.status}): ${response.statusText}`);
      }

      const data = await response.json();
      const content = data.choices?.[0]?.message?.content || formatLocal(rawText);

      return {
        enhanced: true,
        text: content,
        providerUsed: config.providerName || 'Agnes AI'
      };

    } catch (err) {
      console.warn('AI Provider call failed, applying local conversion:', err);
      return {
        enhanced: false,
        text: formatLocal(rawText),
        providerUsed: 'Transformador Heurístico (Falló API)',
        error: err.message
      };
    }
  }
};
