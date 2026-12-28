const ok = { description: 'OK' };
const body = (props, required = Object.keys(props)) => ({
  required: true,
  content: { 'application/json': { schema: { type: 'object', required, properties: props } } },
});
const str = { type: 'string' }, num = { type: 'number' }, id = { name: 'id', in: 'path', required: true, schema: { type: 'integer' } };
const secured = [{ bearerAuth: [] }];
const crud = (tag) => ({
  get: { tags: [tag], summary: `List ${tag}`, security: secured, responses: { 200: ok } },
  post: { tags: [tag], summary: `Create ${tag}`, security: secured, requestBody: body({}, []), responses: { 201: ok } },
});
const crudId = (tag) => ({
  patch: { tags: [tag], summary: `Update ${tag}`, security: secured, parameters: [id], requestBody: body({}, []), responses: { 200: ok } },
  delete: { tags: [tag], summary: `Delete ${tag}`, security: secured, parameters: [id], responses: { 200: ok } },
});
export const openApiSpec = {
  openapi: '3.0.3',
  info: { title: 'QuickGen API', version: '1.0.0', description: 'Quick Gen learning platform API. Send Accept-Language: ar or en for localized content.' },
  servers: [{ url: '/' }],
  components: { securitySchemes: { bearerAuth: { type: 'http', scheme: 'bearer', bearerFormat: 'JWT' } } },
  paths: {
    '/': { get: { tags: ['System'], summary: 'API status', responses: { 200: ok } } },
    '/health': { get: { tags: ['System'], summary: 'Health check', responses: { 200: ok } } },
    '/api/auth/register': { post: { tags: ['Auth'], summary: 'Register a student', requestBody: body({ name: str, email: str, password: str }), responses: { 201: ok, 400: ok, 409: ok } } },
    '/api/auth/login': { post: { tags: ['Auth'], summary: 'Login, returns JWT', requestBody: body({ email: str, password: str }), responses: { 200: ok, 401: ok } } },
    '/api/auth/forgot-password': { post: { tags: ['Auth'], summary: 'Email a 6-digit password reset OTP', requestBody: body({ email: str }), responses: { 200: ok, 400: ok } } },
    '/api/auth/reset-password': { post: { tags: ['Auth'], summary: 'Reset password with the OTP', requestBody: body({ email: str, code: str, password: str }), responses: { 200: ok, 400: ok, 429: ok } } },
    '/api/auth/google': { get: { tags: ['Auth'], summary: 'Start Google OAuth (redirect)', responses: { 302: ok } } },
    '/api/auth/github': { get: { tags: ['Auth'], summary: 'Start GitHub OAuth (redirect)', responses: { 302: ok } } },
    '/api/paths': { get: { tags: ['Catalog'], summary: 'List learning paths', responses: { 200: ok } } },
    '/api/courses': { get: { tags: ['Catalog'], summary: 'List courses', responses: { 200: ok } } },
    '/api/paths/{id}': { get: { tags: ['Catalog'], summary: 'Path details', parameters: [id], responses: { 200: ok } } },
    '/api/courses/{id}/lessons': { get: { tags: ['Catalog'], summary: 'Course lessons', parameters: [id], responses: { 200: ok } } },
    '/api/courses/{id}/enroll': { post: { tags: ['Student'], summary: 'Enroll in a course', security: secured, parameters: [id], responses: { 200: ok } } },
    '/api/lessons/{id}/complete': { post: { tags: ['Student'], summary: 'Mark lesson complete', security: secured, parameters: [id], responses: { 200: ok } } },
    '/api/me/notifications': { get: { tags: ['Student'], summary: 'My notification counts (pending lessons)', security: secured, responses: { 200: ok } } },
    '/api/me/progress': { get: { tags: ['Student'], summary: 'My progress', security: secured, responses: { 200: ok } } },
    '/api/certificates/{code}': { get: { tags: ['Catalog'], summary: 'Verify a certificate', parameters: [{ name: 'code', in: 'path', required: true, schema: str }], responses: { 200: ok, 404: ok } } },
    '/api/contact': { post: { tags: ['Contact'], summary: 'Send a contact message', requestBody: body({ name: str, email: str, subject: str, body: str }), responses: { 201: ok } } },
    '/api/admin/stats': { get: { tags: ['Admin'], summary: 'Dashboard stats', security: secured, responses: { 200: ok } } },
    '/api/admin/notifications': { get: { tags: ['Admin'], summary: 'Notification counts (unread messages)', security: secured, responses: { 200: ok } } },
    '/api/admin/messages': { get: { tags: ['Admin'], summary: 'List contact messages', security: secured, responses: { 200: ok } } },
    '/api/admin/messages/{id}/read': { patch: { tags: ['Admin'], summary: 'Mark a message as read', security: secured, parameters: [id], responses: { 200: ok, 404: ok } } },
    '/api/admin/messages/{id}': { delete: { tags: ['Admin'], summary: 'Delete a message', security: secured, parameters: [id], responses: { 200: ok } } },
    '/api/admin/upload': { post: { tags: ['Admin'], summary: 'Upload an image (multipart, field: image)', security: secured, requestBody: { required: true, content: { 'multipart/form-data': { schema: { type: 'object', properties: { image: { type: 'string', format: 'binary' } } } } } }, responses: { 201: ok } } },
    '/api/admin/users': { get: crud('Admin users').get },
    '/api/admin/users/{id}': { patch: crudId('Admin users').patch, delete: crudId('Admin users').delete },
    '/api/admin/paths': crud('Admin paths'), '/api/admin/paths/{id}': crudId('Admin paths'),
    '/api/admin/courses': crud('Admin courses'), '/api/admin/courses/{id}': crudId('Admin courses'),
    '/api/admin/lessons': crud('Admin lessons'), '/api/admin/lessons/{id}': crudId('Admin lessons'),
    '/api/admin/certificates': crud('Admin certificates'), '/api/admin/certificates/{id}': crudId('Admin certificates'),
  },
};
