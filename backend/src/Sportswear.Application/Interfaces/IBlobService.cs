using System.IO;
using System.Threading.Tasks;

namespace Sportswear.Application.Interfaces;

public interface IBlobService
{
    Task<string> UploadAsync(Stream stream, string fileName, string contentType);
    Task DeleteAsync(string fileUrl);
}
