using Azure.Storage.Blobs;
using Azure.Storage.Blobs.Models;
using Microsoft.Extensions.Configuration;
using Sportswear.Application.Interfaces;

namespace Sportswear.Infrastructure.Services;

public class AzureBlobService : IBlobService
{
    private readonly BlobServiceClient _blobServiceClient;
    private readonly string _containerName;

    public AzureBlobService(IConfiguration configuration)
    {
        var connectionString = configuration["AzureStorage:ConnectionString"];
        _containerName = configuration["AzureStorage:ContainerName"] ?? "images";

        // Initialize the client
        // Ideally this should be checked or handled if connection string is missing, 
        // but for now we assume it's provided as per plan.
        if (string.IsNullOrEmpty(connectionString)) 
        {
             // Fallback or throw, but let's let the SDK handle the error or throw explicitly
             throw new ArgumentNullException(nameof(connectionString), "Azure Storage Connection String is missing from configuration.");
        }

        _blobServiceClient = new BlobServiceClient(connectionString);
    }

    public async Task<string> UploadAsync(Stream stream, string fileName, string contentType)
    {
        var containerClient = _blobServiceClient.GetBlobContainerClient(_containerName);
        
        // Create the container if it doesn't exist. 
        // Note: For production, this might be done once during setup, but safe to check here or ensure created.
        await containerClient.CreateIfNotExistsAsync(PublicAccessType.Blob);

        // Generate a unique name or use provided one. 
        // Ideally, we might want to prepend a Guid to avoid collisions if fileName is "image.jpg"
        var uniqueFileName = $"{Guid.NewGuid()}-{fileName}";
        var blobClient = containerClient.GetBlobClient(uniqueFileName);

        var blobHttpHeaders = new BlobHttpHeaders { ContentType = contentType };
        
        await blobClient.UploadAsync(stream, new BlobUploadOptions { HttpHeaders = blobHttpHeaders });

        return blobClient.Uri.ToString();
    }

    public async Task DeleteAsync(string fileUrl)
    {
        var containerClient = _blobServiceClient.GetBlobContainerClient(_containerName);
        
        // Extract filename from URL
        if (Uri.TryCreate(fileUrl, UriKind.Absolute, out var uri))
        {
             var fileName = Path.GetFileName(uri.LocalPath);
             var blobClient = containerClient.GetBlobClient(fileName);
             await blobClient.DeleteIfExistsAsync();
        }
    }
}
