using MediatR;
using Microsoft.Extensions.Caching.Distributed;
using Microsoft.Extensions.Logging;
using Sportswear.Application.Interfaces;
using System.Text.Json;
using System.Text;

namespace Sportswear.Application.Behaviors;

public class CachingBehavior<TRequest, TResponse> : IPipelineBehavior<TRequest, TResponse>
    where TRequest : IRequest<TResponse>
{
    private readonly IDistributedCache _cache;
    private readonly ILogger<CachingBehavior<TRequest, TResponse>> _logger;

    public CachingBehavior(IDistributedCache cache, ILogger<CachingBehavior<TRequest, TResponse>> logger)
    {
        _cache = cache;
        _logger = logger;
    }

    public async Task<TResponse> Handle(TRequest request, RequestHandlerDelegate<TResponse> next, CancellationToken cancellationToken)
    {
        if (request is not ICacheableQuery cacheableQuery)
        {
            return await next();
        }

        var cachedResponse = await _cache.GetAsync(cacheableQuery.CacheKey, cancellationToken);
        if (cachedResponse != null)
        {
            _logger.LogInformation($"Served response from cache for key: {cacheableQuery.CacheKey}");
            var responseString = Encoding.UTF8.GetString(cachedResponse);
            return JsonSerializer.Deserialize<TResponse>(responseString)!;
        }

        var response = await next();

        var serializedResponse = JsonSerializer.Serialize(response);
        var options = new DistributedCacheEntryOptions
        {
            AbsoluteExpirationRelativeToNow = cacheableQuery.Expiration ?? TimeSpan.FromMinutes(5)
        };

        await _cache.SetAsync(cacheableQuery.CacheKey, Encoding.UTF8.GetBytes(serializedResponse), options, cancellationToken);
        _logger.LogInformation($"Added response to cache for key: {cacheableQuery.CacheKey}");

        return response;
    }
}
