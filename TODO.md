# TODO for AI Mentor Chat Interface Implementation

## Plan Overview
- Update AIMentorScreen.js to include a chat interface with FlatList for messages, TextInput for user input, and Send button.
- Integrate OpenRouter API (https://openrouter.ai/api/v1/chat/completions) using the provided key.
- AI functionalities:
  - Analyze emotions in user messages and correlate with spending patterns (e.g., if happy, suggest spending more on food).
  - Check if weekly/monthly budget is exceeded based on current expenses.
  - Suggest cheaper alternatives (e.g., OTT instead of theater).
  - Monitor spending patterns (e.g., most spending in first or last week).
  - Provide suggestions when user navigates to planner page.
- Load budget and expense data from AsyncStorage ('planner_data' and 'expo_expenses').
- Handle API errors gracefully.

## Steps
- [x] Implement chat UI components in AIMentorScreen.js (FlatList, TextInput, TouchableOpacity for send).
- [x] Add state management for messages, user input, loading state.
- [x] Add functions to load budget and expense data from AsyncStorage.
- [x] Implement sendMessage function: add user message, construct prompt with context, call API, add AI response.
- [x] In prompt, include: user message, detected emotions, budget status, expense summary, spending patterns analysis.
- [x] Handle API response and errors.
- [x] Test chat functionality.
- [x] Ensure data loading works correctly.
- [x] Add any necessary error handling and UI feedback.
